#!/usr/bin/env python3
"""
Vendor Sale Tracker
A simple application to track vendor sales
"""

import json
import os
from datetime import datetime
from typing import List, Dict

class VendorSaleTracker:
    def __init__(self, data_file="sales_data.json"):
        self.data_file = data_file
        self.sales = self.load_data()
    
    def load_data(self) -> List[Dict]:
        """Load sales data from file"""
        if os.path.exists(self.data_file):
            with open(self.data_file, 'r') as f:
                return json.load(f)
        return []
    
    def save_data(self):
        """Save sales data to file"""
        with open(self.data_file, 'w') as f:
            json.dump(self.sales, f, indent=2)
    
    def add_sale(self, vendor_name: str, product: str, amount: float, quantity: int = 1):
        """Add a new sale record"""
        sale = {
            'id': len(self.sales) + 1,
            'vendor': vendor_name,
            'product': product,
            'amount': amount,
            'quantity': quantity,
            'total': amount * quantity,
            'date': datetime.now().isoformat()
        }
        self.sales.append(sale)
        self.save_data()
        print(f"Sale added: {vendor_name} - {product} - ${sale['total']:.2f}")
    
    def view_sales(self):
        """Display all sales"""
        if not self.sales:
            print("No sales recorded yet.")
            return
        
        print("\n=== VENDOR SALES TRACKER ===")
        print(f"{'ID':<3} {'Vendor':<15} {'Product':<20} {'Qty':<5} {'Amount':<8} {'Total':<8} {'Date':<12}")
        print("-" * 80)
        
        for sale in self.sales:
            date_str = sale['date'][:10]  # Just the date part
            print(f"{sale['id']:<3} {sale['vendor']:<15} {sale['product']:<20} {sale['quantity']:<5} ${sale['amount']:<7.2f} ${sale['total']:<7.2f} {date_str}")
    
    def get_vendor_total(self, vendor_name: str) -> float:
        """Get total sales for a specific vendor"""
        return sum(sale['total'] for sale in self.sales if sale['vendor'].lower() == vendor_name.lower())
    
    def get_total_sales(self) -> float:
        """Get total of all sales"""
        return sum(sale['total'] for sale in self.sales)
    
    def run(self):
        """Run the interactive application"""
        while True:
            print("\n=== VENDOR SALE TRACKER ===")
            print("1. Add Sale")
            print("2. View All Sales")
            print("3. Vendor Total")
            print("4. Overall Total")
            print("5. Exit")
            
            choice = input("\nSelect option (1-5): ").strip()
            
            if choice == '1':
                vendor = input("Vendor name: ").strip()
                product = input("Product: ").strip()
                try:
                    amount = float(input("Amount per unit: $"))
                    quantity = int(input("Quantity (default 1): ") or "1")
                    self.add_sale(vendor, product, amount, quantity)
                except ValueError:
                    print("Invalid amount or quantity!")
            
            elif choice == '2':
                self.view_sales()
            
            elif choice == '3':
                vendor = input("Vendor name: ").strip()
                total = self.get_vendor_total(vendor)
                print(f"Total sales for {vendor}: ${total:.2f}")
            
            elif choice == '4':
                total = self.get_total_sales()
                print(f"Total sales overall: ${total:.2f}")
            
            elif choice == '5':
                print("Goodbye!")
                break
            
            else:
                print("Invalid choice!")

if __name__ == "__main__":
    tracker = VendorSaleTracker()
    tracker.run()