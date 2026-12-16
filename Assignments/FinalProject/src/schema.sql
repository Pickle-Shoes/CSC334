CREATE TABLE IF NOT EXISTS projects(
    id integer PRIMARY KEY,
    project_title text UNIQUE,  
    project_description text NOT NULL
);


-- no trailing comma at the end of columns delcaration