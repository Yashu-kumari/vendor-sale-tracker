class CurrencyConverter {
    constructor() {
        this.exchangeRate = 83.12; // USD to INR (approximate)
        this.currentCurrency = localStorage.getItem('currency') || 'USD';
        this.init();
    }

    init() {
        this.addCurrencySelector();
        this.convertExistingValues();
    }

    addCurrencySelector() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.getElementById('currencySelect')) {
            const currencySelect = document.createElement('select');
            currencySelect.id = 'currencySelect';
            currencySelect.className = 'language-select';
            currencySelect.innerHTML = `
                <option value="USD">💵 USD</option>
                <option value="INR">₹ INR</option>
            `;
            currencySelect.value = this.currentCurrency;
            currencySelect.addEventListener('change', (e) => {
                this.switchCurrency(e.target.value);
            });
            navLinks.insertBefore(currencySelect, navLinks.lastElementChild);
        }
    }

    switchCurrency(newCurrency) {
        if (newCurrency === this.currentCurrency) return;
        
        this.currentCurrency = newCurrency;
        localStorage.setItem('currency', newCurrency);
        this.convertExistingValues();
        
        // Update any existing data
        this.updateStoredData();
    }

    convertValue(value, fromCurrency = null) {
        const from = fromCurrency || (this.currentCurrency === 'USD' ? 'INR' : 'USD');
        const to = this.currentCurrency;
        
        if (from === to) return value;
        
        if (from === 'USD' && to === 'INR') {
            return value * this.exchangeRate;
        } else if (from === 'INR' && to === 'USD') {
            return value / this.exchangeRate;
        }
        return value;
    }

    formatCurrency(value) {
        const symbol = this.currentCurrency === 'USD' ? '$' : '₹';
        return `${symbol}${value.toFixed(2)}`;
    }

    convertExistingValues() {
        // Convert stat values
        const statValues = document.querySelectorAll('.stat-value');
        statValues.forEach(element => {
            const text = element.textContent;
            const match = text.match(/[\$₹]([\d,]+\.?\d*)/);
            if (match) {
                const value = parseFloat(match[1].replace(/,/g, ''));
                const converted = this.convertValue(value);
                element.textContent = this.formatCurrency(converted);
            }
        });

        // Convert table values
        const tableCells = document.querySelectorAll('td');
        tableCells.forEach(cell => {
            const text = cell.textContent;
            const match = text.match(/[\$₹]([\d,]+\.?\d*)/);
            if (match) {
                const value = parseFloat(match[1].replace(/,/g, ''));
                const converted = this.convertValue(value);
                cell.textContent = this.formatCurrency(converted);
            }
        });
    }

    updateStoredData() {
        // Update sales data currency
        const sales = JSON.parse(localStorage.getItem('vendorSales') || '[]');
        const updatedSales = sales.map(sale => ({
            ...sale,
            amount: this.convertValue(sale.amount),
            total: this.convertValue(sale.total)
        }));
        localStorage.setItem('vendorSales', JSON.stringify(updatedSales));
        
        // Refresh page data if on dashboard
        if (window.tracker) {
            window.tracker.sales = updatedSales;
            window.tracker.updateDisplay();
        }
    }
}

// Initialize currency converter
document.addEventListener('DOMContentLoaded', () => {
    window.currencyConverter = new CurrencyConverter();
});