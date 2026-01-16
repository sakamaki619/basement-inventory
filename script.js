const inventory = [
  { item: "FCR", qty: 24000 },
  { item: "TRAD", qty: 30000 },              // UPDATED
  { item: "Freeze Mix", qty: 78000 },
  { item: "Green Tea Mix", qty: 0 },
  { item: "Green Tea Paste", qty: 200 },

  { item: "Chickpea", qty: 10800 },
  { item: "Chocolate Chips Mini", qty: 700 },
  { item: "Ricoa / Cocoa Powder", qty: 0 },
  { item: "OREO (pcs)", qty: 1248 },
  { item: "Brown Sugar", qty: 0 },
  { item: "Refined Sugar", qty: 80000 },     // UPDATED

  { item: "Jelly Powder - Lychee", qty: 10000 },
  { item: "Jelly Powder - Red", qty: 10000 },
  { item: "Jelly Powder - White", qty: 35000 },

  { item: "Jolly", qty: 17480 },
  { item: "Peach Halves", qty: 0 },

  { item: "Condensed Milk", qty: 214200 },
  { item: "Fresh Milk", qty: 342000 },

  { item: "Caramel Sauce", qty: 24000 },
  { item: "Chocolate Sauce", qty: 68000 },

  { item: "Syrup - Almond", qty: 0 },
  { item: "Syrup - Hazelnut", qty: 9000 },
  { item: "Syrup - Lemongrass", qty: 0 },
  { item: "Syrup - Lychee", qty: 86000 },
  { item: "Syrup - Peach", qty: 96000 },

  { item: "Tea Bags - Oolong", qty: 8450 },
  { item: "Tea Bags - Peach", qty: 14400 },
  { item: "Tea Bags - Red", qty: 23150 },

  { item: "Hot Lid 8oz", qty: 6300 },
  { item: "Hot Lid 12/16oz", qty: 13000 },

  { item: "Hot Cup 8oz", qty: 5800 },
  { item: "Hot Cup 12oz", qty: 7000 },
  { item: "Hot Cup 16oz", qty: 4500 },

  { item: "Paper Straw Big", qty: 4000 },
  { item: "Paper Straw Small", qty: 8100 },
  { item: "Red Straw Big", qty: 7000 },      // NEW
  { item: "Coffee Sleeves", qty: 2600 },

  { item: "Dome Lid 12oz", qty: 6000 },
  { item: "Dome Lid 12/16oz", qty: 1000 },   // NEW

  { item: "Plastic Cup 12oz", qty: 8000 },
  { item: "Plastic Cup 16oz", qty: 4000 },   // UPDATED
  { item: "Plastic Cup 20oz", qty: 13000 },

  { item: "T.O Single Plastic", qty: 2400 },
  { item: "T.O Double Plastic", qty: 0 }
];

function getStatus(qty) {
  if (qty === 0) return { text: "OS", class: "os" };
  if (qty <= 5000) return { text: "LOW", class: "low" };
  return { text: "OK", class: "ok" };
}

const table = document.getElementById("inventoryTable");

inventory.forEach(i => {
  const status = getStatus(i.qty);
  table.innerHTML += `
    <tr>
      <td>${i.item}</td>
      <td>${i.qty}</td>
      <td class="${status.class}">${status.text}</td>
    </tr>
  `;
});
