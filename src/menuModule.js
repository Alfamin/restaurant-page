const menuItems = [];
const content = document.getElementById('content');

class MenuItem {
  constructor(name, description, price, image) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.image = image;
  }
}

export function addItem(name, description, price, image) {
  const newItem = new MenuItem(name, description, price, image);
  menuItems.push(newItem);
}

export function menuRender() {
  content.innerHTML = '';
  for (let i = 0; i < menuItems.length; i++) {
    const createdNewItem = document.createElement('div');
    createdNewItem.classList.add('menuItem');
    createdNewItem.innerHTML = `
          <img src="${menuItems[i].image}">
    <div class="namePriceDescContainer">
      <div class="menuItemName">${menuItems[i].name}</div>
      <div class="price">${menuItems[i].price}</div>
    </div>
    <div class="menuItemDescription">${menuItems[i].description}</div>`;
    content.append(createdNewItem);

  }
}
