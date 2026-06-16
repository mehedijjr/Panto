function getImgUrl(name) {
  return new URL(`../products/${name}`, import.meta.url).href;
}

export { getImgUrl };