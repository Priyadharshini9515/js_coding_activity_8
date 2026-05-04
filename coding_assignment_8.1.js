  let stops = [
  [77.133549, 11.0241],
  [77.024781, 10.997041],
  [76.991592, 10.997455],
  [76.981118, 10.992959],
  [76.966698, 11.020522]  
  ];

  function showMarkers() {
    mapboxgl.accessToken = 'pk.eyJ1Ijoic2VudGhpbGt1cHB1c3dhbXkiLCJhIjoiY2twbTlkMzBlMDQxYjJ2bXcwcG5xdnhzNCJ9.mmPcPQN_3raRRh8Q0S1kEw';

    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      center: stops[0], // start at Sulur
      zoom: 11,
    });
    for (let i = 0; i < stops.length; i++) {
      setTimeout(() => {
        new mapboxgl.Marker({ color: "red" })
          .setLngLat(stops[i])
          .addTo(map);
      }, i * 1500); // 1.5 sec delay
    }
  }

  window.onload = showMarkers;



// let i;
// let arr=[[77.133549, 11.0241], [77.024781,10.997041], [77.049925,11.003179] , [76.981118,10.992959],  [76.966331,11.020983  ]]
// function createMapmarker() {
//   // TODO: add your own access token
//   mapboxgl.accessToken = 'pk.eyJ1Ijoic2VudGhpbGt1cHB1c3dhbXkiLCJhIjoiY2twbTlkMzBlMDQxYjJ2bXcwcG5xdnhzNCJ9.mmPcPQN_3raRRh8Q0S1kEw';
  

//   let map = new mapboxgl.Map({
//     container: 'map',
//     style: 'mapbox://styles/mapbox/streets-v11',
//     center: arr[i],
//     zoom: 12,
//   });

//  for ( i=0;i<arr.length;i++) { 
// const marker = new mapboxgl.Marker({
//     color: "#f61515ff",
//     draggable: true
// }).setLngLat(arr[i])
//     .addTo(map);
//     // index++;
// }
// setTimeout(1000)
// }
// // Do not edit the code below
// window.onload = () => {
// createMapmarker();
// };