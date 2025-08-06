# How to Add New Python Projects

## Quick Start

To add new projects to your portfolio website, simply edit the `projects-data.json` file in the root directory.

## JSON Structure

Each project should have the following format:

```json
{
  "title": "Your Project Name",
  "description": "Brief description of what your project does",
  "day": 10,
  "difficulty": "Beginner",
  "status": "Completed",
  "progress": 100,
  "code": "# Your Python code here\nprint('Hello World!')",
  "tags": ["Python", "Basics", "Learning"],
  "imageUrl": "https://example.com/image.jpg"
}
```

## Field Explanations

- **title**: Name of your project (required)
- **description**: What the project does (required)
- **day**: Which day of the 100 Days challenge (required, number)
- **difficulty**: `"Beginner"`, `"Intermediate"`, or `"Advanced"` (required)
- **status**: `"Completed"`, `"In Progress"`, or `"Planned"` (required)
- **progress**: Completion percentage 0-100 (optional, use for "In Progress" projects)
- **code**: Your Python code as a string (optional, but needed for live preview)
- **tags**: Array of relevant tags (optional)
- **imageUrl**: Link to project image (optional, uses default if not provided)

## Adding Your Code

When adding Python code to the `code` field:

1. **Escape special characters**: Use `\"` for quotes, `\\n` for new lines
2. **Keep it simple**: The code will run in a browser environment
3. **Use input() for interaction**: The system supports user input
4. **Include comments**: Help others understand your code

## Example Code Format

```json
"code": "# Simple Calculator\ndef add(a, b):\n    return a + b\n\ndef main():\n    print('Welcome to Calculator!')\n    num1 = float(input('Enter first number: '))\n    num2 = float(input('Enter second number: '))\n    result = add(num1, num2)\n    print(f'Result: {result}')\n\nif __name__ == '__main__':\n    main()"
```

## Steps to Add a New Project

1. Open `projects-data.json` in your code editor
2. Add a comma after the last project (if not the first one)
3. Add your new project object following the format above
4. Save the file
5. Restart the application or use the reload endpoint

## Reloading Projects

After adding new projects to the JSON file:

### Option 1: Restart the Application
Simply stop and restart the development server.

### Option 2: Use the Reload API (Advanced)
Send a POST request to `/api/projects/reload` to reload without restarting.

## Tips for Success

1. **Test your code locally first** before adding it to the JSON
2. **Keep descriptions concise** but informative
3. **Use appropriate difficulty levels** based on Python concepts used
4. **Add relevant tags** to help with filtering
5. **Find good images** from Unsplash or similar free sources

## Common Python Libraries Supported

The browser environment supports:
- Standard Python libraries (math, random, datetime, etc.)
- Basic string manipulation
- File operations (limited)
- JSON handling
- Most built-in functions

## Image Sources

For project images, you can use:
- [Unsplash](https://unsplash.com) - Free high-quality images
- [Pixabay](https://pixabay.com) - Free images and illustrations
- Your own hosted images

## Need Help?

If you encounter issues:
1. Check the browser console for errors
2. Verify your JSON syntax is valid
3. Ensure all required fields are present
4. Test your Python code separately first

Happy coding! 🐍