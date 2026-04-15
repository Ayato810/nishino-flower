class TasksController < InertiaController
  def index
    tasks = Item.where(item_type: "Task")
    render inertia: { tasks: tasks }
  end

  def create
    Item.create(name: params[:tag], item_type: "Task", weight: 1)
    redirect_to tasks_path
  end

  def destroy
    Item.find(params[:id]).destroy
    redirect_to tasks_path
  end

  def update
    task = Item.find(params[:id])
    task.update(weight: params[:weight])
    redirect_to tasks_path
  end
end
