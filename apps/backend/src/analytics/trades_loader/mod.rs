mod parsing;
pub mod trades;
mod utils;

use chrono::{NaiveDateTime, TimeZone, Utc};
use chrono_tz::Europe::Belgrade;
use std::fs;

use crate::analytics::{
    trades_loader::parsing::normalize_text,
    types::{CleanMessage, TelegramExport},
};

pub fn get_telegram_export() -> Result<TelegramExport, Box<dyn std::error::Error>> {
    let file_content = fs::read_to_string("result.json")?;
    let export: TelegramExport = serde_json::from_str(&file_content)?;

    Ok(export)
}

pub fn create_clean_messages(export: TelegramExport) -> Vec<CleanMessage> {
    let mut clean_messages = Vec::with_capacity(export.messages.len());

    for msg in export.messages {
        if msg.msg_type != "message" {
            continue;
        }

        if msg.from.as_deref() != Some("Liquidity Conceptives Signals") {
            continue;
        }

        let normalized = normalize_text(msg.text);

        if normalized.trim().is_empty() {
            continue;
        }

        let parsed_date = msg.date.as_deref().and_then(|d| {
            let naive = NaiveDateTime::parse_from_str(d, "%Y-%m-%dT%H:%M:%S").ok()?;
            let local_dt = Belgrade.from_local_datetime(&naive).single()?;
            Some(local_dt.with_timezone(&Utc))
        });

        clean_messages.push(CleanMessage {
            _id: msg.id,
            date: parsed_date,
            text: normalized,
        });
    }

    clean_messages.sort_by_key(|m| m.date);

    clean_messages
}
