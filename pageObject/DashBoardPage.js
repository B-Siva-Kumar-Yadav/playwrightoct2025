class DashBoardPage 
{
    constructor(page){
        this.page = page
        this.products = page.locator('div.card-body')

    }


       
     async searchaddcart(productname){
     const count =await  this.products.count()
 
     for(let i=0 ; i<count; i++){
       const producttext = await this.products.nth(i).locator('b').textContent()
       if(producttext === productname){
        await this.products.nth(i).getByRole('button',{name:' Add To Cart'}).click()
        break;
       
     }

}
}

}

module.exports = {DashBoardPage}