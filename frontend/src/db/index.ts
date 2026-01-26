import * as Sequelize from "rn-sequelize";
import * as SQLite from 'expo-sqlite';
const Model = Sequelize.Model;

export const sequelize = new Sequelize.Sequelize({
  dialectModule: SQLite,
  database: "kids",
  dialectOptions: {
    version: "1.0",
    description: "Kids App Database",
  },
  logging: false,
});

export class Event extends Model { }
Event.init(
  {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: Sequelize.STRING,
    deadline_time: Sequelize.STRING,
    release_time: Sequelize.JSON,
    average_entry_score: Sequelize.INTEGER,
    finished: Sequelize.BOOLEAN,
    data_checked: Sequelize.BOOLEAN,
    highest_scoring_entry: Sequelize.INTEGER,
    deadline_time_epoch: Sequelize.INTEGER,
    deadline_time_game_offset: Sequelize.INTEGER,
    highest_score: Sequelize.INTEGER,
    is_previous: Sequelize.BOOLEAN,
    is_current: Sequelize.BOOLEAN,
    is_next: Sequelize.BOOLEAN,
    cup_leagues_created: Sequelize.BOOLEAN,
    h2h_ko_matches_created: Sequelize.BOOLEAN,
    ranked_count: Sequelize.INTEGER,
    chip_plays: Sequelize.JSON,
    most_selected: Sequelize.INTEGER,
    most_transferred_in: Sequelize.INTEGER,
    top_element: Sequelize.INTEGER,
    top_element_info: Sequelize.JSON,
    transfers_made: Sequelize.INTEGER,
    most_captained: Sequelize.INTEGER,
    most_vice_captained: Sequelize.INTEGER,
  },
  {
    sequelize,
    modelName: "events"
  }
);
