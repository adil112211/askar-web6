/*
 * JavaScript used across the New Logistic Solutions website.
 *
 * At present this script only contains a simple function to toggle the
 * visibility of the navigation menu on small devices. If more dynamic
 * behaviour is needed (for example, language switching without page reload),
 * additional functions can be added here. Keeping the script lightweight
 * ensures quick load times and smooth interactions.
 */

function toggleNav() {
  const nav = document.querySelector('.navbar');
  if (nav) {
    nav.classList.toggle('open');
  }
}