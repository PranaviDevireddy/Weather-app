let bgUrl = "";

async function gethello() {
  try {
    const response = await fetch(
      "https://api.giphy.com/v1/stickers/random?api_key=PkR2EWMjiKONXRg03rYZZSUsxET6SMUl&tag=monsoon&rating=g"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch GIF");
    }

    const data = await response.json();

    bgUrl = data.data.images.original.url;

    document.body.style.backgroundImage = `url("${bgUrl}")`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";
    document.body.style.backgroundPosition = "center";
  } catch (error) {
    console.error("Error fetching GIF:", error);
  }
}

async function getdata() {
  const city = document.getElementById("place").value;
  const apiKey = "da9bfab4c055489f85f130603261702";
  try {
    let url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}`;
    const response = await fetch(url);
    const data = await response.json();

    const div = document.querySelector(".data");

    let time = data.current.last_updated;

    let tempinc = data.current.temp_c;

    let tempinf = data.current.temp_f;

    let lat = data.location.lat;
    let lon = data.location.lon;

    let heatindexc = data.current.heatindex_c;

    let heatindexf = data.current.heatindex_f;

    let humidity = data.current.humidity;

    div.innerHTML = `<p>Time :${time} </p>
                    
                    <p>temp_c/temp_f :${tempinc}/${tempinf} </p>
                    <p>lat: ${lat}</p>
                    <p>lon: ${lon}</p>
                    <p>heat_index_c/heat_index_f: ${heatindexc}/${heatindexf}</p>
                    <p>humidity: ${humidity}</p>`;

    div.style.display = "flex";
    div.style.flexDirection = "column";
  } catch (error) {
    console.log(error);
  }
}

let btn = document.querySelector(".done");

btn.addEventListener("click", () => {
  getdata();
 
});
