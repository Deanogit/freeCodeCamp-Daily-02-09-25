// RGB to Hex
// Given a CSS rgb(r, g, b) color string, return its hexadecimal equivalent.

// Here are some example outputs for a given input:

// Input	Output
// "rgb(255, 255, 255)"	"#ffffff"
// "rgb(1, 2, 3)"	"#010203"
// Make any letters lowercase.
// Return a # followed by six characters. Don't use any shorthand values.

function rgbToHex(rgb) {
  console.log(rgb);
  rgb = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
  console.log(rgb);

  function hexCode(i) {
    return ('0' + parseInt(i).toString(16)).slice(-2);
  }
  return '#' + hexCode(rgb[1]) + hexCode(rgb[2]) + hexCode(rgb[3]);

  // return rgb;
}
