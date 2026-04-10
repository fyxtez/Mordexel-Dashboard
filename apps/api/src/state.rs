use std::sync::Arc;

use crate::analytics::trades_loader::{
    create_clean_messages,
    get_telegram_export,
    trades::build_trade_records,
};
use crate::analytics::types::TradeRecord;

#[derive(Clone)]
pub struct AppState {
    pub trades: Arc<Vec<TradeRecord>>,
}