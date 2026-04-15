class RenameTypeInItems < ActiveRecord::Migration[8.1]
  def change
    rename_column :items, :type, :item_type
  end
end
