use chrono::Utc;
use std::collections::HashMap;

use crate::analytics::{trades_loader::{parsing::parse_trade_event, utils::is_banned_symbol}, types::*};

/// Walk cleaned messages chronologically and produce structured `TradeRecord`s.
pub fn build_trade_records(clean_messages: &[CleanMessage]) -> Vec<TradeRecord> {
    let mut trades: HashMap<SignalKey, TradeRecord> = HashMap::new();

    for msg in clean_messages {
        let Some(event) = parse_trade_event(&msg.text) else {
            continue;
        };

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
                    opened_at: msg.date,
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

                match level {
                    1 => {
                        tr.tp1_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(Outcome::TP1);
                        }
                    }
                    2 => {
                        tr.tp1_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        tr.tp2_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(Outcome::TP2);
                        }
                    }
                    3 => {
                        tr.tp1_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        tr.tp2_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        tr.tp3_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                        if tr.first_outcome.is_none() {
                            tr.first_outcome = Some(Outcome::TP3);
                        }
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

                tr.sl_at.get_or_insert(msg.date.unwrap_or_else(Utc::now));
                if tr.first_outcome.is_none() {
                    tr.first_outcome = Some(Outcome::SL);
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
                Some(Outcome::TP1) => "TP1",
                Some(Outcome::TP2) => "TP2",
                Some(Outcome::TP3) => "TP3",
                Some(Outcome::SL) => "SL",
                None => "-",
            }
        );
    }
}
