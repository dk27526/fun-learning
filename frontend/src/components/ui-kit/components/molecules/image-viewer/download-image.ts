const downloadImage = (url: string, onComplete?: Function) => {
  fetch(url, {
    headers: { "Cache-Control": "no-cache" },
  })
    .then((response) => {
      return response.blob();
    })
    .then((blob) => {
      const downloadLink: any = document.createElement("a");
      downloadLink.href = window.URL.createObjectURL(new Blob([blob]));
      downloadLink.setAttribute("download", "image.png");
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.parentNode.removeChild(downloadLink);
      onComplete?.("success");
    })
    .catch((e) => {
      onComplete?.("error", e);
    });
};

export default downloadImage;
