// const galleryConainer = document.querySelector(".gallery");
// const galleryItems = document.querySelector(".gallery-item");
// const indicator = document.querySelector(".indicator");

// const defaultItemFlex = "0 1 20px";
// const hoverItemFlex = "1 1 400px";

// const updateGalleryItem = ( ) => {
//     galleryItems.forEach((item) => {
//         let flex = defaultItemFlex;
        
//         if(item.isHovered){
//             flex = hoverItemFlex
//         }
//         item.style.flex = flex;

//     });
// };

// galleryItems[0].isHovered = true;
// updateGalleryItems();

// galleryItems.forEach((item) => {
//   item.addEventListener("mouseenter", () => {
//     galleryItems.forEach((otherItem) => {
//         otherItem.isHovered = otherItem == item;

//     });
//     updateGalleryItems();
//   });
// }); 

// galleryConainer.addEventListener("mousemove", (e) =>  {
//     indicator.style.left =`${
//         e.clientx - galleryConainer.getBoundingClientRect().left()
//     }px`
// })



const galleryContainer = document.querySelector(".gallery");
const galleryItems = document.querySelectorAll(".gallery-item");
const indicator = document.querySelector(".indicator");

const defaultItemFlex = "0 1 20px";
const hoverItemFlex = "1 1 400px";

const updateGalleryItems = () => {
  galleryItems.forEach((item) => {
    let flex = defaultItemFlex;

    if (item.isHovered) {
      flex = hoverItemFlex;
    }
    item.style.flex = flex;
  });
};

// Initially, first item is hovered
galleryItems[0].isHovered = true;
updateGalleryItems();

galleryItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    galleryItems.forEach((otherItem) => {
      otherItem.isHovered = otherItem === item;
    });
    updateGalleryItems();
  });
});

galleryContainer.addEventListener("mousemove", (e) => {
  const rect = galleryContainer.getBoundingClientRect();
  indicator.style.left = `${e.clientX - rect.left}px`;
});
