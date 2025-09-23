import "./main.css";
import "./sass/main.scss";
import { mount } from "svelte";
import { MainPage } from "./components";

console.log('Hello, World!');

const html = document.querySelector('html');
html?.classList.remove('no-js');

mount(MainPage, {
  target: document.getElementById('app') || document.body,
  props: {
    propFromOutside: 'Hey guy!',
  }
})