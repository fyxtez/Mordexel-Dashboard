use std::collections::HashMap;

use chrono::{Duration, TimeZone, Utc};

use crate::analytics::{
    trades_loader::{parsing::parse_trade_event, utils::is_banned_symbol},
    types::*,
};

/// Walk cleaned messages chronologically and produce structured `TradeRecord`s.
pub fn build_trade_records(clean_messages: &[CleanMessage]) -> Vec<TradeRecord> {
    let mut trades: HashMap<SignalKey, TradeRecord> = HashMap::new();
    let dataset_start = Utc.with_ymd_and_hms(2026, 2, 6, 0, 0, 0).unwrap();

    for msg in clean_messages {
        let Some(event) = parse_trade_event(&msg.text) else {
            continue;
        };

        let Some(event_time) = msg.date else {
            eprintln!("event missing date, msg_id={}", msg._id);
            continue;
        };

        if event_time < dataset_start {
            continue;
        }

        match event {
            TradeEvent::NewSignal {
                symbol,
                timeframe,
                entry,
                stop_loss,
                side,
            } => {
                if is_banned_symbol(&symbol) {
                    continue;
                }
                let key: SignalKey = (symbol.clone(), timeframe.clone(), entry.clone());

                trades.entry(key).or_insert_with(|| TradeRecord {
                    symbol,
                    timeframe,
                    entry,
                    stop_loss,
                    side,
                    opened_at: Some(event_time),
                    tp1_at: None,
                    tp2_at: None,
                    tp3_at: None,
                    sl_at: None,
                    first_outcome: None,
                    is_closed: false,
                });
            }

            TradeEvent::TakeProfit {
                symbol,
                timeframe,
                entry,
                level,
            } => {
                if is_banned_symbol(&symbol) {
                    continue;
                }
                let key: SignalKey = (symbol.clone(), timeframe.clone(), entry.clone());

                let Some(tr) = trades.get_mut(&key) else {
                    continue;
                };

                // let Some(tr) = trades.get_mut(&key) else {
                //     eprintln!(
                //         "unmatched event: time={} symbol={} timeframe={} entry={} msg_id={}",
                //         event_time.to_rfc3339(),
                //         symbol,
                //         timeframe,
                //         entry,
                //         msg._id
                //     );
                //     continue;
                // };

                match level {
                    1 => {
                        tr.tp1_at.get_or_insert(event_time);
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(TradeOutcome::TP1);
                        }
                    }
                    2 => {
                        tr.tp1_at.get_or_insert(event_time);
                        tr.tp2_at.get_or_insert(event_time);
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(TradeOutcome::TP1);
                        }
                    }
                    3 => {
                        tr.tp1_at.get_or_insert(event_time);
                        tr.tp2_at.get_or_insert(event_time);
                        tr.tp3_at.get_or_insert(event_time);
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(TradeOutcome::TP1);
                        }
                        tr.is_closed = true;
                    }
                    _ => {}
                }
            }

            TradeEvent::StopLoss {
                symbol,
                timeframe,
                entry,
            } => {
                if is_banned_symbol(&symbol) {
                    continue;
                }
                let key: SignalKey = (symbol.clone(), timeframe.clone(), entry.clone());

                let Some(tr) = trades.get_mut(&key) else {
                    continue;
                };

                // let Some(tr) = trades.get_mut(&key) else {
                //     eprintln!(
                //         "unmatched event: symbol={} timeframe={} entry={} text_id={}",
                //         symbol, timeframe, entry, msg._id
                //     );
                //     continue;
                // };

                tr.sl_at.get_or_insert(event_time);
                if tr.first_outcome.is_none() {
                    tr.first_outcome = Some(TradeOutcome::SL);
                }
                tr.is_closed = true;
            }
        }
    }

    let mut out: Vec<TradeRecord> = trades.into_values().collect();
    out.sort_by(|a, b| {
        (a.opened_at, &a.symbol, &a.timeframe, &a.entry).cmp(&(
            b.opened_at,
            &b.symbol,
            &b.timeframe,
            &b.entry,
        ))
    });

    let now = Utc::now();
    let stale_after = Duration::days(3);

    for t in &out {
        let Some(opened_at) = t.opened_at else {
            continue;
        };

        if t.is_closed {
            continue;
        }

        let has_progress = t.tp1_at.is_some() || t.tp2_at.is_some() || t.tp3_at.is_some();
        if !has_progress {
            continue;
        }

        if now - opened_at < stale_after {
            continue;
        }

        println!(
        "stale unresolved trade: {} {} entry={} opened_at={:?} tp1={:?} tp2={:?} tp3={:?} sl={:?}",
        t.symbol,
        t.timeframe,
        t.entry,
        t.opened_at,
        t.tp1_at,
        t.tp2_at,
        t.tp3_at,
        t.sl_at
    );
    }

    out
}

/// Debug-print all trade records in a table.
#[allow(dead_code)]
pub fn print_trade_records(trades: &[TradeRecord]) {
    println!("\n=== Trades (Structured) ===");
    println!(
        "{:<8} {:<4} {:<12} {:<20} {:<8} {:<8} {:<8} {:<8} {:<10}",
        "Symbol", "TF", "Entry", "OpenedAt", "TP1", "TP2", "TP3", "SL", "First"
    );

    for t in trades {
        println!(
            "{:<8} {:<4} {:<12} {:<20} {:<8} {:<8} {:<8} {:<8} {:<10}",
            t.symbol,
            t.timeframe,
            t.entry,
            t.opened_at
                .map(|d| d.to_rfc3339())
                .unwrap_or_else(|| "-".into()),
            if t.tp1_at.is_some() { "Y" } else { "-" },
            if t.tp2_at.is_some() { "Y" } else { "-" },
            if t.tp3_at.is_some() { "Y" } else { "-" },
            if t.sl_at.is_some() { "Y" } else { "-" },
            match t.first_outcome {
                Some(TradeOutcome::TP1) => "TP1",
                Some(TradeOutcome::TP2) => "TP2",
                Some(TradeOutcome::TP3) => "TP3",
                Some(TradeOutcome::SL) => "SL",
                None => "-",
            }
        );
    }
}
