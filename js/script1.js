// let city = 'navsari';
// let api_key = '60a7a68c15465ff365a9a5c4a3ea5083';
// let api = `http://api.openweathermap.org/data/2.5/weather?appid=${api_key}&q=${city}&units=metric`;
// const button = document.querySelector('#button');
// const display_city = document.querySelector('#city');
// const display_temp = document.querySelector('#temp');

// const handleapi = async() =>{
//     try {
//         let res = await fetch(api);
//         let data = await res.json();
//         console.log(data);
        
//         display_city.textContent = `city: ${data.name}`;
//         display_temp.textContent = `temp: ${data.main.temp}`;
//     } catch (error) {
//         console.log(error);
        
//     }
// }

// button.addEventListener('click',handleapi);