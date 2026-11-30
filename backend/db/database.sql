
CREATE TABLE "role" (
  "role_id" int PRIMARY KEY,
  "role_name" varchar(50),
  "role_description" varchar(100)
);


CREATE TABLE "user" (
  "user_id" int PRIMARY KEY,
  "full_name" varchar(100),
  "email" varchar(100) UNIQUE,
  "password" varchar(255) NOT NULL
);


CREATE TABLE "project" (
  "project_id" varchar(10) PRIMARY KEY,
  "project_name" varchar(100)
);


CREATE TABLE "assignment" (
  "assignment_id" int PRIMARY KEY,
  "user_id" int NOT NULL,
  "project_id" varchar(10) NOT NULL,
  "role_id" int NOT NULL,
  "assigned_hours" int,
  FOREIGN KEY ("user_id") REFERENCES "user" ("user_id") ON DELETE CASCADE,
  FOREIGN KEY ("project_id") REFERENCES "project" ("project_id") ON DELETE CASCADE,
  FOREIGN KEY ("role_id") REFERENCES "role" ("role_id") ON DELETE CASCADE
);
