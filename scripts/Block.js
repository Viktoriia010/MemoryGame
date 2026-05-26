class Block {
  image;
  block;
  static id = 0;
  static color = "orange";
  static size = 140;
  constructor(image, block) {
    Block.id++;
    this.image = image;
    const mainBlock = document.getElementById("main-block");
    this.block = block;
    block.classList.add("cell");
    block.style.display = "flex";
    block.style.justifyContent = "center";
    block.style.alignItems = "center";
    block.style.borderRadius = "20px";
    block.style.border = "3px solid white";
    block.style.width = Block.size + "px";
    block.style.height = Block.size + "px";
    block.style.backgroundColor = Block.color;
    mainBlock.appendChild(block);
    block.id = Block.id;
  }
  openCard() {
    this.block.style.backgroundImage = `url("${this.image}")`;
    this.block.style.backgroundSize = "cover";
  }
  closeCard() {
    this.block.style.backgroundImage = "none";
    this.block.style.backgroundColor = "orange";
  }
  unvisibleBlock() {
    this.block.style.visibility = "hidden";
  }
  static setColor(color) {
    Block.color = color;
  }
  static setSize(size) {
    Block.size = size;
  }
}
export default Block;
