class DropTask < ActiveRecord::Migration[8.1]
  def change
    drop_table :tasks
  end
end
