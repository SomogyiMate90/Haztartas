   function showCat() {
    const html = HtmlService.createHtmlOutput(`
    <div id="modal" style="
      width: 100%;
      height: 100%;
      background: white;
      text-align: center;
      padding: 20px;
      box-sizing: border-box;
    ">
      <div id="image-container"></div>
    </div>

    <script>
      function fetchCatImage() {
        fetch('https://api.thecatapi.com/v1/images/search')
          .then(response => response.json())
          .then(data => {
            const imgContainer = document.getElementById('image-container');
            imgContainer.innerHTML = '<img src="' + data[0].url + '" style="width: 100%; max-width: 600px; height: auto; object-fit: contain;">';
          })
          .catch(error => console.error('Hiba történt:', error));
      }
      fetchCatImage()
    </script>
  `)
    .setWidth(1000)
    .setHeight(690);
  
  SpreadsheetApp.getUi().showModalDialog(html, "Ügyes voltál itt egy macska");
}     