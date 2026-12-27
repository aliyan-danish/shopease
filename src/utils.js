// Demo conversion rate: the API gives prices in US dollars
export const USD_TO_PKR = 280
export const FREE_DELIVERY_FROM = 5000
export const DELIVERY_FEE = 250

export const toPKR = (usd) => Math.round(usd * USD_TO_PKR)
export const formatPKR = (amount) => `Rs. ${amount.toLocaleString('en-PK')}`
// "home-decoration" -> "Home Decoration"
export const formatCategory = (name) =>
  name.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')
