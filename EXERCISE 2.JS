function formatName(text) {
    const names = text.trim().split(" ");

    const firstName = names[0].toUpperCase();

    const otherNames = names.slice(1).map(name =>
        name.toLowerCase().slice(0, 1).toUpperCase() + name.toLowerCase().slice(1)
    );

    return [firstName, ...otherNames].join(" ");
}

// Test the function
console.log(formatName(" uwase aline "));
console.log(formatName("ishimwe BRUNO"));