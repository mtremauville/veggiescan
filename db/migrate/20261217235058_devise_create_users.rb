class DeviseCreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string :email, null: false, default: ""
      t.string :encrypted_password, null: false, default: ""
      t.string :first_name
      t.string :provider
      t.string :uid
      t.integer :role, null: false, default: 0
      t.boolean :guest, null: false, default: false

      # Recoverable
      t.string :reset_password_token
      t.datetime :reset_password_sent_at

      # Rememberable
      t.datetime :remember_created_at

      # Lockable
      t.integer :failed_attempts, null: false, default: 0
      t.string :unlock_token
      t.datetime :locked_at

      t.datetime :terms_accepted_at, null: false

      t.timestamps null: false
    end

    add_index :users, :email, unique: true
    add_index :users, [ :provider, :uid ], unique: true
    add_index :users, :reset_password_token, unique: true
    add_index :users, :unlock_token, unique: true
  end
end
