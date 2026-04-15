class AddWeightToItems < ActiveRecord::Migration[8.1]
  def change
    add_column :items, :weight, :integer
  end
end
