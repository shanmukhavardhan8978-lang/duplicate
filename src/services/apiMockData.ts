export const API_DATA = {
  GOLD: {
    price: '6,245.50',
    change: 1.2,
    changeValue: 74.15,
    color: '#D4AF37',
    chart: [6100, 6120, 6080, 6150, 6140, 6190, 6210, 6200, 6245.50],
    position: { invested: '1,50,000', returns: '12,450', returnPercent: 8.3, qty: '24.5', avgBuy: '5,800' },
    activity: [
      { id: '1', type: 'BUY', title: 'Bought Gold', date: '12 Oct, 10:45 AM', amount: '25,000', status: 'Success' },
      { id: '2', type: 'SELL', title: 'Sold Gold', date: '05 Oct, 02:15 PM', amount: '10,000', status: 'Success' },
    ]
  },
  SILVER: {
    price: '78.25',
    change: -0.5,
    changeValue: -0.40,
    color: '#00B4D8',
    chart: [79.5, 79.2, 79.8, 79.1, 78.9, 78.5, 78.0, 78.25],
    position: { invested: '45,000', returns: '-225', returnPercent: -0.5, qty: '575.0', avgBuy: '78.64' },
    activity: [
      { id: '3', type: 'SELL', title: 'Sold Silver', date: '10 Oct, 11:20 AM', amount: '5,000', status: 'Pending' },
      { id: '4', type: 'SELL', title: 'Withdrawal', date: '01 Oct, 09:00 AM', amount: '2,500', status: 'Success' },
    ]
  }
};
