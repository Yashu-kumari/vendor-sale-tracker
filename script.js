class VendorSaleTracker {
    constructor() {
        this.sales = this.loadData();
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateDisplay();
        
        // Check if vendor filter is set from vendors page
        const filterVendor = localStorage.getItem('filterVendor');
        if (filterVendor) {
            document.getElementById('vendorFilter').value = filterVendor;
            this.filterSales(filterVendor);
            localStorage.removeItem('filterVendor');
        }
    }

    bindEvents() {
        document.getElementById('saleForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addSale();
        });

        document.getElementById('vendorFilter').addEventListener('input', (e) => {
            this.filterSales(e.target.value);
        });

        document.getElementById('clearFilter').addEventListener('click', () => {
            document.getElementById('vendorFilter').value = '';
            this.filterSales('');
        });
    }

    loadData() {
        const data = localStorage.getItem('vendorSales');
        return data ? JSON.parse(data) : [];
    }

    saveData() {
        localStorage.setItem('vendorSales', JSON.stringify(this.sales));
    }

    addSale() {
        const vendor = document.getElementById('vendor').value.trim();
        const product = document.getElementById('product').value.trim();
        const amount = parseFloat(document.getElementById('amount').value);
        const quantity = parseInt(document.getElementById('quantity').value);

        if (!vendor || !product || !amount || !quantity) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        const sale = {
            id: Date.now(),
            vendor: vendor,
            product: product,
            amount: amount,
            quantity: quantity,
            total: amount * quantity,
            date: new Date().toISOString()
        };

        this.sales.unshift(sale);
        this.saveData();
        this.updateDisplay();
        this.clearForm();
        this.showNotification(`Sale added: ${vendor} - ${product} - $${sale.total.toFixed(2)}`, 'success');
    }

    deleteSale(id) {
        if (confirm('Are you sure you want to delete this sale?')) {
            this.sales = this.sales.filter(sale => sale.id !== id);
            this.saveData();
            this.updateDisplay();
            this.showNotification('Sale deleted successfully', 'success');
        }
    }

    clearForm() {
        document.getElementById('saleForm').reset();
        document.getElementById('quantity').value = '1';
    }

    updateDisplay() {
        this.updateStats();
        this.updateSalesTable();
        this.updateVendorSummary();
    }

    updateStats() {
        const totalSales = this.sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalItems = this.sales.reduce((sum, sale) => sum + sale.quantity, 0);
        const vendors = [...new Set(this.sales.map(sale => sale.vendor))];

        document.getElementById('totalSales').textContent = `${window.currencyConverter ? window.currencyConverter.formatCurrency(totalSales) : '$' + totalSales.toFixed(2)}`;
        document.getElementById('totalItems').textContent = totalItems;
        document.getElementById('activeVendors').textContent = vendors.length;
    }

    updateSalesTable(filteredSales = null) {
        const tbody = document.getElementById('salesTableBody');
        const salesToShow = filteredSales || this.sales;

        if (salesToShow.length === 0) {
            tbody.innerHTML = '<tr class="no-data"><td colspan="7">No sales found</td></tr>';
            return;
        }

        tbody.innerHTML = salesToShow.map(sale => `
            <tr>
                <td>${new Date(sale.date).toLocaleDateString()}</td>
                <td>${sale.vendor}</td>
                <td>${sale.product}</td>
                <td>${sale.quantity}</td>
                <td>${window.currencyConverter ? window.currencyConverter.formatCurrency(sale.amount) : '$' + sale.amount.toFixed(2)}</td>
                <td>${window.currencyConverter ? window.currencyConverter.formatCurrency(sale.total) : '$' + sale.total.toFixed(2)}</td>
                <td>
                    <button class="delete-btn" onclick="tracker.deleteSale(${sale.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('');
    }

    filterSales(filterText) {
        if (!filterText) {
            this.updateSalesTable();
            return;
        }

        const filtered = this.sales.filter(sale => 
            sale.vendor.toLowerCase().includes(filterText.toLowerCase())
        );
        this.updateSalesTable(filtered);
    }

    updateVendorSummary() {
        const vendorTotals = {};
        
        this.sales.forEach(sale => {
            if (!vendorTotals[sale.vendor]) {
                vendorTotals[sale.vendor] = {
                    total: 0,
                    items: 0,
                    sales: 0
                };
            }
            vendorTotals[sale.vendor].total += sale.total;
            vendorTotals[sale.vendor].items += sale.quantity;
            vendorTotals[sale.vendor].sales += 1;
        });

        const vendorCards = document.getElementById('vendorCards');
        const vendorSummary = document.getElementById('vendorSummary');

        if (Object.keys(vendorTotals).length === 0) {
            vendorSummary.style.display = 'none';
            return;
        }

        vendorSummary.style.display = 'block';
        vendorCards.innerHTML = Object.entries(vendorTotals)
            .sort(([,a], [,b]) => b.total - a.total)
            .map(([vendor, data]) => `
                <div class="vendor-card">
                    <h3>${vendor}</h3>
                    <p>$${data.total.toFixed(2)}</p>
                    <small>${data.sales} sales • ${data.items} items</small>
                </div>
            `).join('');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            background: type === 'success' ? 
                'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' : 
                'linear-gradient(135deg, #f87171 0%, #ef4444 100%)'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    exportData() {
        const dataStr = JSON.stringify(this.sales, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'vendor_sales_data.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                if (Array.isArray(importedData)) {
                    this.sales = importedData;
                    this.saveData();
                    this.updateDisplay();
                    this.showNotification('Data imported successfully', 'success');
                } else {
                    throw new Error('Invalid data format');
                }
            } catch (error) {
                this.showNotification('Error importing data', 'error');
            }
        };
        reader.readAsText(file);
    }
}

// Initialize the application
const tracker = new VendorSaleTracker();

// Add some sample data if none exists
if (tracker.sales.length === 0) {
    const sampleSales = [
        {
            id: Date.now() - 3000,
            vendor: 'Tech Solutions',
            product: 'Laptop Stand',
            amount: 45.99,
            quantity: 2,
            total: 91.98,
            date: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: Date.now() - 2000,
            vendor: 'Office Supplies Co',
            product: 'Wireless Mouse',
            amount: 25.50,
            quantity: 1,
            total: 25.50,
            date: new Date(Date.now() - 43200000).toISOString()
        },
        {
            id: Date.now() - 1000,
            vendor: 'Tech Solutions',
            product: 'USB Cable',
            amount: 12.99,
            quantity: 3,
            total: 38.97,
            date: new Date().toISOString()
        }
    ];
    
    tracker.sales = sampleSales;
    tracker.saveData();
    tracker.updateDisplay();
}