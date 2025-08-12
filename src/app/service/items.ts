import { Injectable } from '@angular/core';
import { products } from '../productmodel';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Items {
   productlist:products[]=[{
        productId:"1",
        productName:"Ring",
        productDescription:"22Kt Gold Trendy  Design  Ring 93VD3858",
        productCategory:"Rings",
        productPrice:"36000",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/1bdefe94714fcd7dcc850ab66b8f5472/image/26966637a/blessed-balaji-gold-finger-ring-97vn1569-97vn1569.webp"
    },
    {
        productId:"2",
        productName:"chain",
        productDescription:"Contemporary Gold Hollow Rope Chain 64MHOAA37496",
        productCategory:"chains",
        productPrice:"115960",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/26214d347/contemporary-gold-hollow-rope-chain-64mhoaa37496-64mhoaa37496.jpg"
    },
    {   
        productId:"3",
        productName:"Bangles",
        productDescription:"Shanvika Lakshmi Paisley Motif Gold Bangles",
        productCategory:"Bangles",
        productPrice:"391386",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/1bdefe94714fcd7dcc850ab66b8f5472/image/267383074/shanvika-lakshmi-paisley-motif-gold-bangles-125mhoca43014-125mhoca43003.webp"
    },
    {
        productId:"4",
        productName:"Harams",
        productDescription:"22Kt Gold Antique Bridal Haram 124MHOFB11777",
        productCategory:"Harams",
        productPrice:"440576",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/277870d8e/22kt-gold-antique-bridal-haram-124mhofb11777-124mhofb11777.webp"
    },
    {
        productId:"5",
        productName:"Earrings",
        productDescription:"Eternal Bond Gold Jhumkas 135MHOFB13768",
        productCategory:"earrings",
        productPrice:"102265",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/27802c623/eternal-bond-gold-jhumkas-135mhofb13768-135mhofb13768.webp"
    },
    {   
        productId:"6",
        productName:"bracelete",
        productDescription:"Nature's Melody Gold Bracelet 54MHODB14857",
        productCategory:"bracelete",
        productPrice:"69610",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/270962494/nature-s-melody-gold-bracelet-54mhodb14857-54mhodb14857.webp"
    },
    {
        productId:"7",
        productName:"hipblet",
        productDescription:"Antique Nagas Temple Gold Vaddanam for Brides",
        productCategory:"hipblet",
        productPrice:"864594",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/1bdefe94714fcd7dcc850ab66b8f5472/image/276965308/antique-nagas-temple-gold-vaddanam-for-brides-58mhofb5700.webp"
    },
    {
        productId:"8",
        productName:"Ring",
        productDescription:"Gold Antique Design Necklace Set | Bridal Collection",
        productCategory:"Rings",
        productPrice:"40000",
        productImage:"https://i.pinimg.com/736x/c7/9b/e2/c79be278aee5d76ed6cae6066a5c3fd0.jpg"
    },
    {   
        productId:"9",
        productName:"chain",
        productDescription:"14K Gold Plated Cubic Zirconia Diamond Pendant Necklace",
        productCategory:"chains",
        productPrice:"85000",
        productImage:"https://i.pinimg.com/736x/ac/3e/26/ac3e2644a71851129e2940e96b2b5ac2.jpg"
    },
    {
        productId:"10",
        productName:"Earrings",
        productDescription:"Royal Bloom Ruby Emerald Gold Earrings",
        productCategory:"Earrings",
        productPrice:"72465",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/26881dfa4/royal-bloom-ruby-emerald-gold-earrings-76mhodb3834.jpg"
    },
    {
        productId:"11",
        productName:"chokar",
        productDescription:"Gold Antique Design Necklace Set | Bridal Collection(8279062000)",
        productCategory:"chokar",
        productPrice:"80000",
        productImage:"https://i.pinimg.com/736x/70/95/78/70957894a1f15187aedece8b8d5c9e1a.jpg"
    },
    {   
        productId:"12",
        productName:"chain",
        productDescription:"Shimmering Kids Gold Chain 64VE4559",
        productCategory:"chains",
        productPrice:"68000",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/241357f11/shimmering-kids-gold-chain-64ve4559-64ve4559.jpg"
    },
    {
        productId:"13",
        productName:"hipblet",
        productDescription:"Regal Opulent Gold Vaddanam 601MHOFB6589",
        productCategory:"hipblet",
        productPrice:"594594",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/webp_image/catalog/product/cache/1bdefe94714fcd7dcc850ab66b8f5472/image/2766677d9/regal-opulent-gold-vaddanam-601mhofb6589-601mhofb6589.webp"
    },
    {
        productId:"14",
        productName:"Ring",
        productDescription:"Gold Antique Design| new Collection",
        productCategory:"Rings",
        productPrice:"60000",
        productImage:"https://i.pinimg.com/1200x/18/77/ff/1877fface42bc04539be4572dfb3ba8a.jpg"
    },
    {   
        productId:"15",
        productName:"Haram",
        productDescription:"14K Gold Plated Cubic Zirconia Diamond Pendant Long Necklace",
        productCategory:"harams",
        productPrice:"290000",
        productImage:"https://i.pinimg.com/736x/ae/b7/3f/aeb73fea662a7f3017686cda54432cb0.jpg"
    },
    {
        productId:"16",
        productName:"chokar",
        productDescription:"",
        productCategory:"chokars",
        productPrice:"164594",
        productImage:"https://i.pinimg.com/1200x/a9/b3/e5/a9b3e5dbd20f1ab19a70cb5f2f3cfa5f.jpg"
    },
    {
        productId:"17",
        productName:"chain",
        productDescription:"Modish Fancy Gold Pugb Chain 64MHOAA36494",
        productCategory:"chains",
        productPrice:"80000",
        productImage:"https://cdnmedia-breeze.vaibhavjewellers.com/media/catalog/product/cache/30d09bf8af51e4fea389519968dfdb4b/image/26207f623/modish-fancy-gold-pugb-chain-64mhoaa36494-64mhoaa36494.jpg"
    },
    {   
        productId:"18",
        productName:"Bangles",
        productDescription:"Antique Finished Nakshi Bangles Set/indian Bangles Set, High Quality Bangle Set, 22k Gold Plated",
        productCategory:"Bangles",
        productPrice:"250000",
        productImage:"https://i.pinimg.com/1200x/a0/29/bd/a029bd7bcc4604611ad60e73b5fe886a.jpg"
    },
    {
        productId:"19",
        productName:"Bracelete",
        productDescription:"22k Gold Bracelet for Men Boy , Yellow Gold Bracelet, Stylish Design, Indian Gold Bracelet Jewelry for Gift",
        productCategory:"braceletes",
        productPrice:"96494",
        productImage:"https://i.pinimg.com/1200x/95/3d/39/953d39e98b640a2bc2c56a54f4f61282.jpg"
    },
    {
        productId:"20",
        productName:"Earrings",
        productDescription:"Diamond Earrings are Enhance your style and elevate your look with the enchanting beauty of our elegant earrings.",
        productCategory:"Earrings",
        productPrice:"80000",
        productImage:"https://i.pinimg.com/1200x/09/23/07/09230753bf1df51d79a12b5fe87f7fee.jpg"
    },
    {   
        productId:"21",
        productName:"chains",
        productDescription:"Women's Gold Fancy Chain",
        productCategory:"chains",
        productPrice:"65000",
        productImage:"https://i.pinimg.com/736x/3a/f2/9d/3af29dbebf5215ec22bf42e1dd7f413c.jpg"
    },
    {
        productId:"22",
        productName:"Vaddanam",
        productDescription:"Gold Vaddanam for Brides",
        productCategory:"hipblet",
        productPrice:"664594",
        productImage:"https://i.pinimg.com/1200x/dc/f0/d9/dcf0d96d8eba2f189f420f36518ed73b.jpg"
    },
    {
        productId:"23",
        productName:"Ring",
        productDescription:"Couple Wedding Rings - Engagement Gold Ring Designs",
        productCategory:"Rings",
        productPrice:"90000",
        productImage:"https://i.pinimg.com/1200x/ba/e1/db/bae1dbd7fa1061f367d47ed5ae6f6bf6.jpg"
    },
    {   
        productId:"24",
        productName:"Haram",
        productDescription:"Discover latest Gold Haram Designs . Select from our catalogue of Long gold haram sets and traditional gold necklaces crafted with love.",
        productCategory:"harams",
        productPrice:"350000",
        productImage:"https://i.pinimg.com/1200x/e4/7b/d9/e47bd9099d46fe45160058aa8e0b3f6c.jpg"
    },
    {
        productId:"25",
        productName:"Necklaces",
        productDescription:"Antique Nagas Temple Gold Vaddanam for Brides",
        productCategory:"Necklace",
        productPrice:"84594",
        productImage:"https://i.pinimg.com/1200x/a7/ad/59/a7ad595d2a02a634856022f2564db3b9.jpg"
    },
    {
        productId:"26",
        productName:"Lockets",
        productDescription:"",
        productCategory:"Rings",
        productPrice:"50000",
        productImage:"https://i.pinimg.com/1200x/17/1e/a5/171ea56d14214689f48bb84eb681b73e.jpg"
    },
    {   
        productId:"27",
        productName:"Bangles",
        productDescription:"Gold Jewelry, Diamond Jewelry, Online Jewelry Shop",
        productCategory:"bangles",
        productPrice:"180000",
        productImage:"https://i.pinimg.com/1200x/76/82/34/7682348cc13817e8268df17cd40b42b2.jpg"
    },
    {
        productId:"28",
        productName:"Haram",
        productDescription:"Antique Nagas Temple Gold Vaddanam for Brides",
        productCategory:"harams",
        productPrice:"275000",
        productImage:"https://i.pinimg.com/1200x/8c/d2/b6/8cd2b6bbc3271bedacdcee293928a280.jpg"
    },
    {
        productId:"29",
        productName:"Necklase",
        productDescription:"",
        productCategory:"necklase",
        productPrice:"65000",
        productImage:"https://i.pinimg.com/736x/06/5f/57/065f57147acbc341983fffea9f8fd46d.jpg"
    },
    {   
        productId:"30",
        productName:"Earrings",
        productDescription:"14K Gold Plated Cubic Zirconia Diamond Pendant Necklace",
        productCategory:"earrings",
        productPrice:"50000",
        productImage:"https://i.pinimg.com/1200x/58/95/29/589529cc364202689d3cefbaa690891a.jpg"
    },
]
    getProducts(){
      return of(this.productlist)
    }
    addproducts(proobj:products){
        this.productlist.push(proobj);
        return "Product Added Succesfully"
    }
    deleteproduct(pid:any){
        const index=this.productlist.findIndex((e)=>e.productId==pid);
        if(index!=-1){
            this.productlist.splice(index,1);
            return "Product Deleted Successfully"
        }
        else{
            return "Something Went Wrong"
        }
    }
    updateproduct(obj:any){
    const index=this.productlist.findIndex((e)=>e.productId==obj.productId)
    this.productlist.splice(index,1,obj)
    return "product update";
   }
   getproductById(pid:any){
    return this.productlist.find(e=>e.productId==pid);
   }
   searchbytype(str1:any){
    return of(this.productlist.filter(i=>i.productCategory.includes(str1)));
   } 
   
}
 