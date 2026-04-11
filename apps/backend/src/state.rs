use std::sync::Arc;

use crate::analytics::types::TradeRecord;

#[derive(Clone)]
pub struct AppState {
    pub trades: Arc<Vec<TradeRecord>>,
}
