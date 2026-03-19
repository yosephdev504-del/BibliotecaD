$ErrorActionPreference = "Stop"
$baseDir = "c:\Users\MIGUEL PAZ BARAHONA\Desktop\yoseph proy"

$foldersToAdd = @(
    @{ name = "Word"; disk_folder = "Word"; tag = "Ofimatica" },
    @{ name = "Fundacion Zamora Teran"; disk_folder = "Fundación Zamora Terán"; tag = "Educacion" },
    @{ name = "Libros de Referencia"; disk_folder = "Libros Referencia"; tag = "Lectura" },
    @{ name = "Segundo Grado"; disk_folder = "Segundo Grado"; tag = "Educacion Basica" },
    @{ name = "Tercer Grado"; disk_folder = "Tercer Grado"; tag = "Educacion Basica" },
    @{ name = "Documentos"; disk_folder = "Documentos"; tag = "Varios" }
)

$libraryAdditions = @()

foreach ($cat in $foldersToAdd) {
    $fullPath = Join-Path $baseDir $cat.disk_folder
    if (-not (Test-Path $fullPath)) { continue }
    
    $catData = @{
        name     = $cat.name
        folder   = $cat.disk_folder
        tag      = $cat.tag
        files    = @()
        children = @()
    }
    
    $items = Get-ChildItem -Path $fullPath
    foreach ($item in $items) {
        if ($item.PSIsContainer) {
            $child = @{
                name   = $item.Name
                folder = $item.Name
                files  = @()
            }
            $subItems = Get-ChildItem -Path $item.FullName
            foreach ($subItem in $subItems) {
                if ($subItem.PSIsContainer) {
                    $subCount = (Get-ChildItem -Path $subItem.FullName).Count
                    $child.files += @{
                        name = $subItem.Name
                        type = "folder"
                        disk = $subItem.Name
                        size = 0
                        note = "$subCount archivos"
                    }
                }
                else {
                    $child.files += @{
                        name = $subItem.Name
                        disk = $subItem.Name
                        size = $subItem.Length
                    }
                }
            }
            $catData.children += $child
        }
        else {
            $catData.files += @{
                name = $item.Name
                disk = $item.Name
                size = $item.Length
            }
        }
    }
    
    if ($catData.files.Count -eq 0) { $catData.Remove('files') }
    if ($catData.children.Count -eq 0) { $catData.Remove('children') }
    
    $libraryAdditions += $catData
}

$libraryAdditions | ConvertTo-Json -Depth 10 | Out-File -FilePath "$baseDir\new_library.json" -Encoding UTF8
