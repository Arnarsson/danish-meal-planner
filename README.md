# 🍽️ Interaktiv Madplan & Prissammenligner (DK)

> Smart Danish family meal planning with price optimization across multiple stores

## ✨ Features

### Core Functionality
- **7-Day Meal Planning**: Vegetarian base with optional meat add-ons
- **Family Configuration**: Support for adults, children, and babies with portion scaling
- **Price Comparison**: Real-time comparison across Netto, REMA 1000, Bilka, Lidl, and SuperBrugsen
- **Macro Tracking**: Detailed nutritional planning with daily targets
- **Guest Management**: Dynamic portion adjustment for guests
- **Shopping Lists**: Organized by store with smart optimization
- **CSV Export**: Export meal plans, shopping lists, and price comparisons

### Smart Features
- Batch cooking recommendations
- Smart shopping tips for maximum savings
- Child and baby meal adaptations
- Interactive meal swapping
- Current offers tracking

## 🚀 Quick Start

### Installation
```bash
# Clone the repository
git clone https://github.com/Arnarsson/danish-meal-planner.git
cd danish-meal-planner

# Install dependencies
npm install

# Start development server
npm start
```

### Usage
1. **Configure your family** in the Setup tab
2. **Click "Generer Madplan"** to create your weekly meal plan
3. **Navigate tabs** to view different sections:
   - **Ugeplan**: Weekly meal overview
   - **Indkøb**: Shopping list by store
   - **Priser**: Price comparison and savings
   - **Makros**: Nutritional planning
4. **Export to CSV** for printing or sharing
5. **Edit meals** directly in the interface

## 🛠️ Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **LocalStorage** - Data persistence (coming soon)

## 📊 Default Configuration

```javascript
{
  family: {
    adults: 2,
    children: 1,
    baby: 1,
    vegetarianAdult: true
  },
  meatEaterMacros: {
    kcal: 2500,
    protein: 180,
    carbs: 260,
    fat: 70
  },
  stores: {
    primary: 'Netto Dragør',
    alternatives: ['REMA 1000', 'Bilka', 'Lidl', 'SuperBrugsen']
  }
}
```

## 🎯 Interactive Commands

The app supports various interactive commands through the UI:
- `/swap` - Swap meals between days
- `/replace` - Replace specific meals
- `/set_guests` - Configure guest settings
- `/macros` - Adjust macro targets
- `/stores` - Change store preferences
- `/export` - Export data to CSV

## 🔜 Upcoming Features

- [ ] LocalStorage persistence for meal history
- [ ] Meal bank with 20+ pre-configured meals
- [ ] Reality tracking (actual vs. planned)
- [ ] Smart pantry management
- [ ] Price history tracking
- [ ] Drag-and-drop meal planning
- [ ] Photo meal diary
- [ ] Multi-week planning

## 📈 Optimization Tips

### Price Optimization
- Compare prices across multiple stores
- Plan shopping routes based on savings vs. travel cost
- Track weekly offers and bulk buy opportunities

### Nutrition Optimization
- Adjust portions based on actual consumption
- Use tuning knobs: +10g oil (+90 kcal), -50g rice (-70 kcal)
- Balance macros across all meals

### Time Optimization
- Batch cook on Sundays (90 minutes)
- Prepare base ingredients for multiple meals
- Plan quick meals for busy days

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for your own meal planning needs!

## 🙏 Acknowledgments

- Danish grocery stores for price data structure
- Families using the system for feedback
- React and Tailwind communities

---

**Built with ❤️ for Danish families who want to eat well and save money**