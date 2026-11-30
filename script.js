document.addEventListener('DOMContentLoaded', () => {
  // Берём текущий URL страницы подписки (очищенный от лишних хэшей)
  const subscriptionUrl = window.location.href.split('#')[0];
  const encodedUrl = encodeURIComponent(subscriptionUrl);

  const btnHapp = document.getElementById('btn-happ');
  const btnV2RayTun = document.getElementById('btn-v2raytun');
  const btnCopy = document.getElementById('btn-copy');
  const copyText = document.getElementById('copy-text');

  // Настраиваем диплинки для прямого импорта подписки в приложения
  if (btnHapp) {
    btnHapp.href = `happ://add/${subscriptionUrl}`;
  }

  if (btnV2RayTun) {
    btnV2RayTun.href = `v2raytun://import/${subscriptionUrl}`;
  }

  // Копирование ссылки подписки в буфер обмена
  if (btnCopy) {
    btnCopy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(subscriptionUrl);
        showCopiedFeedback();
      } catch (err) {
        // Резервный способ для старых мобильных браузеров / WebView
        const tempInput = document.createElement('input');
        tempInput.value = subscriptionUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showCopiedFeedback();
      }
    });
  }

  let copyTimeout;
  function showCopiedFeedback() {
    clearTimeout(copyTimeout);
    btnCopy.classList.add('copied');
    copyText.textContent = 'Ссылка скопирована ✓';

    copyTimeout = setTimeout(() => {
      btnCopy.classList.remove('copied');
      copyText.textContent = 'Скопировать ссылку';
    }, 2500);
  }
});
