import os
import json

BASE_DIR = r"c:\Users\MIGUEL PAZ BARAHONA\Desktop\yoseph proy"
FOLDERS_TO_ADD = ["Word", "Fundación Zamora Terán", "Libros Referencia"]

def get_file_size(filepath):
    try:
        return os.path.getsize(filepath)
    except:
        return 0

def scan_directory(name, disk_folder, icon, accent, tag):
    full_path = os.path.join(BASE_DIR, disk_folder)
    
    if not os.path.exists(full_path):
        return None

    cat_data = {
        "name": name,
        "folder": disk_folder,
        "icon": icon,
        "accent": accent,
        "tag": tag,
        "files": []
    }

    children = []

    for item in os.listdir(full_path):
        item_path = os.path.join(full_path, item)
        if os.path.isdir(item_path):
            child = {
                "name": item,
                "folder": item,
                "icon": "📁",
                "files": []
            }
            # scan subfiles
            for subitem in os.listdir(item_path):
                subitem_path = os.path.join(item_path, subitem)
                if os.path.isdir(subitem_path):
                    # We only go 1 subfolder deep in the UI currently, so let's just add it as a folder reference
                    child["files"].append({
                        "name": subitem,
                        "type": "folder",
                        "disk": subitem,
                        "size": 0,
                        "note": f"{len(os.listdir(subitem_path))} archivos"
                    })
                else:
                    child["files"].append({
                        "name": subitem,
                        "disk": subitem,
                        "size": get_file_size(subitem_path)
                    })
            children.append(child)
        else:
            cat_data["files"].append({
                "name": item,
                "disk": item,
                "size": get_file_size(item_path)
            })

    if children:
        cat_data["children"] = children

    return cat_data

library_additions = []
library_additions.append(scan_directory("Word", "Word", "📝", "#2563eb", "Ofimática"))
library_additions.append(scan_directory("Fundación Zamora Terán", "Fundación Zamora Terán", "🏫", "#f59e0b", "Educación"))
library_additions.append(scan_directory("Libros de Referencia", "Libros Referencia", "📚", "#8b5cf6", "Lectura"))

with open(os.path.join(BASE_DIR, "new_library.json"), "w", encoding="utf-8") as f:
    json.dump([item for item in library_additions if item], f, ensure_ascii=False, indent=2)

print("Generated new_library.json")
