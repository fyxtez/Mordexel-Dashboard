use axum::{Json, extract::State};
use serde::Serialize;

use crate::{dto::{
    OverviewHealthDto, OverviewInsightDto, OverviewMetaDto, OverviewPerformanceDto,
    OverviewResponseDto, OverviewRiskDto, OverviewTotalTradesDto, TradeDto,
}, state::AppState};

#[derive(Debug, Serialize)]
pub struct HealthResponse {
    pub status: &'static str,
}

pub async fn health() -> Json<HealthResponse> {
    Json(HealthResponse { status: "ok" })
}

pub async fn get_overview(State(state): State<AppState>) -> Json<OverviewResponseDto> {
    Json(OverviewResponseDto {
        meta: OverviewMetaDto {
            timeframe: "30m".to_string(),
            model: "tp2_tp3_split".to_string(),
            trade_count: 164,
            resolved_trades: 131,
            unresolved_trades: 33,
            start_date: "2026-01-21".to_string(),
            end_date: "2026-04-01".to_string(),
            duration_days: 70,
        },
        performance: OverviewPerformanceDto {
            total_r: 84.25,
            expectancy_r: 0.514,
            win_rate_pct: 72.0,
            profit_factor: 2.83,
        },
        risk: OverviewRiskDto {
            max_drawdown_r: 7.0,
            max_loss_streak: 7,
            stability: 0.524,
            avg_win_r: 1.104,
            avg_mae_r: -0.410,
            win_loss_ratio: 1.10,
            max_win_streak: 20,
            unresolved_pct: 20.4,
        },
        health: OverviewHealthDto {
            avg_r_7d: 0.382,
            avg_r_14d: 0.198,
            avg_r_30d: 0.476,
            status: "weakening".to_string(),
            status_reason: "7d < 30d".to_string(),
        },
        insight: OverviewInsightDto {
            kind: "cluster_edge".to_string(),
            title: "Cluster trades outperform solo".to_string(),
            cluster_avg_r: 0.629,
            solo_avg_r: 0.291,
            edge_pct: 116.0,
        },
        total_trades: OverviewTotalTradesDto{
            total_trades:state.trades.len() as u32
        }
    })
}

pub async fn get_trades(State(state): State<AppState>) -> Result<Json<Vec<TradeDto>>, String> {
    let items: Vec<TradeDto> = state
        .trades
        .iter()
        .map(|t| TradeDto::from(t))
        .collect();

    Ok(Json(items))
}