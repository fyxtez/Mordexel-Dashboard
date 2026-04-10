/// Returns `true` for symbols that should be excluded from all analysis.
pub fn is_banned_symbol(symbol: &str) -> bool {
    matches!(symbol, "ASTERUSDT" | "ASTER")
}
