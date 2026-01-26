#!/bin/bash

# Loop through all SVG files
for file in *.tsx; do
  # Skip if it's not a file
  if [ ! -f "$file" ]; then
    continue
  fi
  
  # Check if the file contains web-specific SVG elements
  if grep -q "<svg" "$file"; then
    echo "Updating $file..."
    
    # Create a temporary file
    temp_file=$(mktemp)
    
    # Add the import statement at the top
    echo "import * as React from \"react\"" > "$temp_file"
    echo "import Svg, { SvgProps, Path } from \"react-native-svg\"" >> "$temp_file"
    
    # Extract the component name and props
    component_name=$(grep -o "const [A-Za-z0-9]* = (props" "$file" | cut -d' ' -f2)
    if [ -z "$component_name" ]; then
      component_name="SvgComponent"
    fi
    
    # Add the component declaration
    echo "" >> "$temp_file"
    echo "const $component_name = (props: SvgProps) => (" >> "$temp_file"
    
    # Replace svg with Svg and path with Path
    sed -n '/<svg/,/<\/svg>/p' "$file" | sed 's/<svg/<Svg/g' | sed 's/<\/svg>/<\/Svg>/g' | sed 's/<path/<Path/g' | sed 's/<\/path>/<\/Path>/g' | sed 's/xmlns="http:\/\/www.w3.org\/2000\/svg"//g' >> "$temp_file"
    
    # Add the export statement
    echo ")" >> "$temp_file"
    echo "export default $component_name" >> "$temp_file"
    
    # Replace the original file with the updated one
    mv "$temp_file" "$file"
    
    echo "Updated $file"
  fi
done

echo "All SVG files have been updated to use React Native SVG components." 