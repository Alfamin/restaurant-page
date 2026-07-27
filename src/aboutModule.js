export function aboutRender() {
  const content = document.getElementById('content');
  content.innerHTML = '';
  const containerDiv = document.createElement('div');

  const aboutText = document.createElement('p');
  aboutText.textContent =
    'The most delicious recepies brought to you by the most talented chefs with love';

  const contactInfoContainer = document.createElement('div');

  const Email = document.createElement('p');
  Email.textContent = 'Email address: totaly@real.email ';
  const phoneNumber = document.createElement('p');
  phoneNumber.textContent = 'Phone number: +1 234 5678 ';

  const location = document.createElement('p');
  location.textContent = 'location: 639 Fifth Circle Yonkers NY 10975';

  
  content.append(aboutText);
  containerDiv.append(Email, phoneNumber, location);
  content.append(contactInfoContainer);
  content.append(containerDiv);
}
