export default defineNuxtPlugin(() => {
  return {
    provide: {
      Toaster: (message: string, state: string) => {
        const toastElement = document.createElement('div');
        toastElement.className = 'toast';
        toastElement.innerHTML = `
          <div class="toast-top">
            ${state !== 'success' ? `
              <div class="toast-top-right-image">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="mask0_3256_106" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16">
                  <rect width="16" height="16" fill="#D9D9D9"/>
                  </mask>
                  <g mask="url(#mask0_3256_106)">
                    <path d="M3.70703 3.4043L3 4.11133L6.88867 8L3 11.8896L3.70703 12.5967L7.5957 8.70801L11.4844 12.5967L12.1934 11.8896L8.30273 8L12.1914 4.11133L11.4844 3.4043L7.5957 7.29297L3.70703 3.4043Z" fill="#FF0404"/>
                  </g>
                </svg>
              </div>` : `
              <div class="toast-top-right-image-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="mask0_3256_39484" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="16">
                  <rect width="16" height="16" fill="#D9D9D9"/>
                  </mask>
                  <g mask="url(#mask0_3256_39484)">
                    <path d="M6.36641 11.9996L2.56641 8.19958L3.51641 7.24958L6.36641 10.0996L12.4831 3.98291L13.4331 4.93291L6.36641 11.9996Z" fill="#18C535"/>
                  </g>
                </svg>
              </div>`}
              
            <button class="toast-top-left-image">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.8374 9.68642L9.68593 8.83789L7.84745 6.99941L9.68593 5.16094L8.8374 4.31241L6.99893 6.15089L5.16045 4.31241L4.31192 5.16094L6.1504 6.99941L4.31192 8.83789L5.16045 9.68642L6.99893 7.84794L8.8374 9.68642ZM11.5277 11.5216C10.9048 12.1445 10.2005 12.6131 9.41487 12.9273C8.6292 13.2416 7.82388 13.3987 6.99893 13.3987C6.17397 13.3987 5.36882 13.2418 4.58347 12.9278C3.79812 12.6139 3.09298 12.1444 2.46804 11.5195C1.8431 10.8946 1.37546 10.1912 1.06512 9.40947C0.75478 8.62772 0.599609 7.82437 0.599609 6.99941C0.599609 6.17446 0.756579 5.36931 1.07052 4.58396C1.38447 3.79861 1.85391 3.09347 2.47884 2.46853C3.10378 1.84359 3.80712 1.37595 4.58887 1.06561C5.37062 0.755268 6.17397 0.600098 6.99893 0.600098C7.82388 0.600098 8.62812 0.756148 9.41162 1.06825C10.1951 1.38036 10.8983 1.84784 11.5212 2.47068C12.144 3.09353 12.6126 3.79779 12.9268 4.58347C13.2411 5.36914 13.3982 6.17446 13.3982 6.99941C13.3982 7.82437 13.2422 8.6286 12.9301 9.41211C12.618 10.1956 12.1505 10.8988 11.5277 11.5216Z" fill="#2F3E6D"/>
              </svg>
            </button>
          </div>
          <div class="toast-middle">
            <div class="toast-middle-heading-one">
              <span class="toast-middle-heading-one-message">${state}</span>
            </div>
            <div class="toast-middle-heading-two">
              <span class="toast-middle-heading-two-message">${message}</span>
            </div>
          </div>
          <div class="toast-last">
            <div class="toast-last-bar">
              <div class="loader">
                <div></div>
              </div>
            </div>
          </div>
        `;

        // Append the toast to the body (or another container)
        document.body.appendChild(toastElement);

        // Add 'show' class to trigger the opacity transition
        requestAnimationFrame(() => {
          toastElement.classList.add('show');
        });

        // Add event listener to the close button
        const closeButton = toastElement.querySelector('.toast-top-left-image');
        if (closeButton) {
          closeButton.addEventListener('click', () => {
            toastElement.classList.remove('show');
            setTimeout(() => {
              document.body.removeChild(toastElement);
            }, 500); // Allow time for fade-out transition
          });
        }

        // Remove the toast after a few seconds if not manually closed
        setTimeout(() => {
          if (document.body.contains(toastElement)) {
            toastElement.classList.remove('show');
            setTimeout(() => {
              if (document.body.contains(toastElement)) {
                document.body.removeChild(toastElement);
              }
            }, 500); // Allow time for fade-out transition
          }
        }, 3000);
      }
    }
  }
});
