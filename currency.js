class Currency {
    constructor() {
        this.url = "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_e2s5l09C5dmLihimoBOYi948TvpQLDtjg6PGD4e9&base_currency=";
    }

    async exchange(value, firstSelection, secondSelection) {
        const response = await fetch(`${this.url}${firstSelection}`);
        if (!response.ok) {
            throw new Error("Sunucuya Bağlanılamadı");
        }
        const result = await response.json();
        const resultExchange = value * result.data[secondSelection];
        return resultExchange;

    }
}