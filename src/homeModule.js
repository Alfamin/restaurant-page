export function homeModuleRender() {
  const content = document.getElementById('content');
  content.innerHTML = '';
  const header = document.createElement('h1');
  header.textContent = 'Persian Restaurant';
  header.classList.add('header');
  content.append(header);

  const description = document.createElement('p');
  description.textContent =
    'From the heart of persia we have brought you the most delicious recepies for persian foods prepared by the most talented chefs.';
  description.classList.add('description');
  content.append(description);

  const location = document.createElement('p');
  location.textContent = '639 Fifth Circle Yonkers NY 10975';
  location.classList.add('location');
  content.append(location);
}
