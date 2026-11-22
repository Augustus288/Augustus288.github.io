import * as THREE from 'three';
const textureLoader = new THREE.TextureLoader();

const container = document.getElementById('containthree');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, container.clientWidth / container.clientHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setClearColor(0xFFFFFF);
renderer.setSize( container.clientWidth, container.clientHeight );
renderer.setAnimationLoop( animate );
container.appendChild( renderer.domElement );

const geometry = new THREE.PlaneGeometry(5,5);
const material = new THREE.MeshBasicMaterial( {
    side: THREE.DoubleSide,
    map:textureLoader.load('./img/cat.jpg')
 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );


camera.position.z = 5;

function animate( time ) {

  cube.rotation.y = time / 1000;

  renderer.render( scene, camera );

}