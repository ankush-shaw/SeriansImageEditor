let filters = {
  Brightness: {
    value: 100,
    unit: "%",
    min: 0,
    max: 200,
  },

  Contrast: {
    value: 100,
    unit: "%",
    min: 0,
    max: 200,
  },
  HueRotation: {
    value: 0,
    unit: "deg",
    min: 0,
    max: 360,
  },
  Saturation: {
    value: 100,
    unit: "%",
    min: 0,
    max: 200,
  },
  Blur: {
    value: 0,
    unit: "px",
    min: 0,
    max: 20,
  },
  GreyScale: {
    value: 0,
    unit: "%",
    min: 0,
    max: 100,
  },
  Sepia: {
    value: 0,
    unit: "%",
    min: 0,
    max: 100,
  },
  Opacity: {
    value: 100,
    unit: "%",
    min: 0,
    max: 100,
  },
  Invert: {
    value: 0,
    unit: "%",
    min: 0,
    max: 100,
  },
};

const presets = {
  Original: {
    Brightness: 100,
    Contrast: 100,
    HueRotation: 0,
    Saturation: 100,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Vintage: {
    Brightness: 105,
    Contrast: 90,
    HueRotation: 10,
    Saturation: 80,
    Blur: 0,
    GreyScale: 0,
    Sepia: 45,
    Opacity: 100,
    Invert: 0,
  },

  Warm: {
    Brightness: 110,
    Contrast: 115,
    HueRotation: 350,
    Saturation: 130,
    Blur: 0,
    GreyScale: 0,
    Sepia: 20,
    Opacity: 100,
    Invert: 0,
  },

  Cool: {
    Brightness: 100,
    Contrast: 105,
    HueRotation: 20,
    Saturation: 115,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Dramatic: {
    Brightness: 90,
    Contrast: 150,
    HueRotation: 0,
    Saturation: 130,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  BlackWhite: {
    Brightness: 100,
    Contrast: 125,
    HueRotation: 0,
    Saturation: 0,
    Blur: 0,
    GreyScale: 100,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Soft: {
    Brightness: 108,
    Contrast: 90,
    HueRotation: 0,
    Saturation: 95,
    Blur: 1,
    GreyScale: 0,
    Sepia: 10,
    Opacity: 100,
    Invert: 0,
  },

  Vibrant: {
    Brightness: 108,
    Contrast: 115,
    HueRotation: 0,
    Saturation: 170,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Fade: {
    Brightness: 115,
    Contrast: 75,
    HueRotation: 0,
    Saturation: 90,
    Blur: 0,
    GreyScale: 0,
    Sepia: 15,
    Opacity: 90,
    Invert: 0,
  },

  Dreamy: {
    Brightness: 115,
    Contrast: 85,
    HueRotation: 0,
    Saturation: 110,
    Blur: 2,
    GreyScale: 0,
    Sepia: 5,
    Opacity: 100,
    Invert: 0,
  },

  Retro: {
    Brightness: 95,
    Contrast: 110,
    HueRotation: 15,
    Saturation: 75,
    Blur: 0,
    GreyScale: 0,
    Sepia: 55,
    Opacity: 100,
    Invert: 0,
  },

  Noir: {
    Brightness: 85,
    Contrast: 170,
    HueRotation: 0,
    Saturation: 0,
    Blur: 0,
    GreyScale: 100,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Neon: {
    Brightness: 115,
    Contrast: 145,
    HueRotation: 35,
    Saturation: 200,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },

  Sunset: {
    Brightness: 110,
    Contrast: 115,
    HueRotation: 340,
    Saturation: 150,
    Blur: 0,
    GreyScale: 0,
    Sepia: 30,
    Opacity: 100,
    Invert: 0,
  },

  Cyberpunk: {
    Brightness: 105,
    Contrast: 150,
    HueRotation: 60,
    Saturation: 180,
    Blur: 0,
    GreyScale: 0,
    Sepia: 0,
    Opacity: 100,
    Invert: 0,
  },
};

const downloadButton = document.querySelector(".btn-download");
const resetButton = document.querySelector(".btn-reset");
const imageInput = document.getElementById("image-upload");
const imagePreview = document.querySelector(".preview-image");
const canvasCtx = imagePreview.getContext("2d");
const file = null;
let image = null;

function createFilter() {
  function createFilterSlider(name, value, min, max, unit) {
    const sliderContainer = document.createElement("div");
    sliderContainer.classList.add("filter-control");
    const input = document.createElement("input");
    input.type = "range";
    input.id = name;
    input.min = min;
    input.max = max;
    input.value = value;
    input.classList.add("filter-slider");

    const label = document.createElement("label");
    label.innerText = name;
    label.setAttribute("for", name);
    label.classList.add("filter-label");
    sliderContainer.appendChild(label);
    sliderContainer.appendChild(input);

    input.addEventListener("input", function () {
      filters[name].value = input.value;
      applyFilters();
    });

    return sliderContainer;
  }
  Object.keys(filters).forEach((filterName) => {
    const filter = filters[filterName];
    const slider = createFilterSlider(
      filterName,
      filter.value,
      filter.min,
      filter.max,
      filter.unit,
    );
    document.querySelector(".filters").appendChild(slider);
  });
}

imagePreview.style.display = "none";
createFilter();
imageInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  const placeholder = document.querySelector(".placeholder-content");
  placeholder.style.display = "none";
  imagePreview.style.display = "block";

  const img = new Image();
  img.src = URL.createObjectURL(file);
  img.onload = () => {
    image = img;
    imagePreview.width = img.width;
    imagePreview.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  canvasCtx.clearRect(0, 0, imagePreview.width, imagePreview.height);
  canvasCtx.filter = `brightness(${filters.Brightness.value}${filters.Brightness.unit})
  contrast(${filters.Contrast.value}${filters.Contrast.unit})
  hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
  saturate(${filters.Saturation.value}${filters.Saturation.unit})
  blur(${filters.Blur.value}${filters.Blur.unit})
  grayscale(${filters.GreyScale.value}${filters.GreyScale.unit})
  sepia(${filters.Sepia.value}${filters.Sepia.unit})
  opacity(${filters.Opacity.value}${filters.Opacity.unit})
  invert(${filters.Invert.value}${filters.Invert.unit})`;
  canvasCtx.drawImage(image, 0, 0);
}

resetButton.addEventListener("click", (e) => {
  filters = {
    Brightness: {
      value: 100,
      unit: "%",
      min: 0,
      max: 200,
    },

    Contrast: {
      value: 100,
      unit: "%",
      min: 0,
      max: 200,
    },
    HueRotation: {
      value: 0,
      unit: "deg",
      min: 0,
      max: 360,
    },
    Saturation: {
      value: 100,
      unit: "%",
      min: 0,
      max: 200,
    },
    Blur: {
      value: 0,
      unit: "px",
      min: 0,
      max: 20,
    },
    GreyScale: {
      value: 0,
      unit: "%",
      min: 0,
      max: 100,
    },
    Sepia: {
      value: 0,
      unit: "%",
      min: 0,
      max: 100,
    },
    Opacity: {
      value: 100,
      unit: "%",
      min: 0,
      max: 100,
    },
    Invert: {
      value: 0,
      unit: "%",
      min: 0,
      max: 100,
    },
  };
  document.querySelector(".filters").innerHTML = "";
  createFilter();
  applyFilters();
});

downloadButton.addEventListener("click", (e) => {
  let link = document.createElement("a");
  link.download = "Edited-image.png";
  link.href = imagePreview.toDataURL();
  link.click();
});

Object.keys(presets).forEach((presetName) => {
  const presetBtn = document.createElement("h3");
  presetBtn.innerText = presetName;
  document.querySelector(".preset").appendChild(presetBtn);

  presetBtn.addEventListener("click", (e) => {
    const preset = presets[presetName];
    Object.keys(preset).forEach((filterName) => {
      filters[filterName].value = preset[filterName];
    });
    document.querySelector(".filters").innerHTML = "";
    createFilter();
    applyFilters();
  });
});
