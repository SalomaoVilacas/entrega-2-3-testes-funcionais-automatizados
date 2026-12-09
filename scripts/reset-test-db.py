from pathlib import Path
import sqlite3
import sys


database_path = Path(sys.argv[1])
with sqlite3.connect(database_path) as connection:
    connection.execute("DELETE FROM todos")
    connection.execute("DELETE FROM sqlite_sequence WHERE name = 'todos'")
    connection.commit()
