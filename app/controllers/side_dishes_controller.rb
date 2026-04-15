class SideDishesController < InertiaController
  def index
    girls = Item.where(item_type: "Girl")
    situations = Item.where(item_type: "Situation")
    render inertia:  "side-dishes/index", props: { girls: girls, situations: situations }
  end

  def create
    Item.create(name: params[:tag], item_type: params[:item_type])
    redirect_to side_dishes_path
  end

  def destroy
    Item.find(params[:id]).destroy
    redirect_to side_dishes_path
  end
end
