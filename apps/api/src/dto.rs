use serde::Serialize;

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
