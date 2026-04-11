use serde::Serialize;

use crate::analytics::types::{TradeOutcome, TradeRecord, TradeSide};

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewResponseDto {
    pub meta: OverviewMetaDto,
    pub performance: OverviewPerformanceDto,
    pub risk: OverviewRiskDto,
    pub health: OverviewHealthDto,
    pub insight: OverviewInsightDto,
    pub total_trades: OverviewTotalTradesDto,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewTotalTradesDto {
    pub total_trades: u32,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewMetaDto {
    pub timeframe: String,
    pub model: String,
    pub trade_count: u32,
    pub resolved_trades: u32,
    pub unresolved_trades: u32,
    pub start_date: String,
    pub end_date: String,
    pub duration_days: u32,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewPerformanceDto {
    pub total_r: f64,
    pub expectancy_r: f64,
    pub win_rate_pct: f64,
    pub profit_factor: f64,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewRiskDto {
    pub max_drawdown_r: f64,
    pub max_loss_streak: u32,
    pub stability: f64,
    pub avg_win_r: f64,
    pub avg_mae_r: f64,
    pub win_loss_ratio: f64,
    pub max_win_streak: u32,
    pub unresolved_pct: f64,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewHealthDto {
    pub avg_r_7d: f64,
    pub avg_r_14d: f64,
    pub avg_r_30d: f64,
    pub status: String,
    pub status_reason: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverviewInsightDto {
    pub kind: String,
    pub title: String,
    pub cluster_avg_r: f64,
    pub solo_avg_r: f64,
    pub edge_pct: f64,
}


#[derive(Debug, Serialize)]
pub struct TradeDto {
    pub symbol: String,
    pub timeframe: String,
    pub entry: String,
    pub stop_loss: String,
    pub side: String,
    pub opened_at: Option<String>,
    pub tp1_at: Option<String>,
    pub tp2_at: Option<String>,
    pub tp3_at: Option<String>,
    pub sl_at: Option<String>,
    pub first_outcome: Option<String>,
    pub is_closed: bool,
}


impl From<TradeRecord> for TradeDto {
    fn from(value: TradeRecord) -> Self {
        Self {
            symbol: value.symbol,
            timeframe: value.timeframe,
            entry: value.entry,
            stop_loss: value.stop_loss,
            side: match value.side {
                TradeSide::Long => "Long".to_string(),
                TradeSide::Short => "Short".to_string(),
            },
            opened_at: value.opened_at.map(|d| d.to_rfc3339()),
            tp1_at: value.tp1_at.map(|d| d.to_rfc3339()),
            tp2_at: value.tp2_at.map(|d| d.to_rfc3339()),
            tp3_at: value.tp3_at.map(|d| d.to_rfc3339()),
            sl_at: value.sl_at.map(|d| d.to_rfc3339()),
            first_outcome: value.first_outcome.map(|o| match o {
                TradeOutcome::TP1 => "TP1".to_string(),
                TradeOutcome::TP2 => "TP2".to_string(),
                TradeOutcome::TP3 => "TP3".to_string(),
                TradeOutcome::SL => "SL".to_string(),
            }),
            is_closed: value.is_closed,
        }
    }
}



impl From<&TradeRecord> for TradeDto {
    fn from(value: &TradeRecord) -> Self {
        Self {
            symbol: value.symbol.clone(),
            timeframe: value.timeframe.clone(),
            entry: value.entry.clone(),
            stop_loss: value.stop_loss.clone(),
            side: match value.side {
                TradeSide::Long => "Long".to_string(),
                TradeSide::Short => "Short".to_string(),
            },
            opened_at: value.opened_at.map(|d| d.to_rfc3339()),
            tp1_at: value.tp1_at.map(|d| d.to_rfc3339()),
            tp2_at: value.tp2_at.map(|d| d.to_rfc3339()),
            tp3_at: value.tp3_at.map(|d| d.to_rfc3339()),
            sl_at: value.sl_at.map(|d| d.to_rfc3339()),
            first_outcome: value.first_outcome.map(|o| match o {
                TradeOutcome::TP1 => "TP1".to_string(),
                TradeOutcome::TP2 => "TP2".to_string(),
                TradeOutcome::TP3 => "TP3".to_string(),
                TradeOutcome::SL => "SL".to_string(),
            }),
            is_closed: value.is_closed,
        }
    }
}