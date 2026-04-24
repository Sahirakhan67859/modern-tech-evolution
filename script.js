class DeveloperProfile {
    constructor(name, role, skills) {
        this.name = name;
        this.role = role;
        this.skills = skills;
    }

    
    getMagicMessage() {
        return `Hello! I am ${this.name}, a ${this.role}. I am expert in ${this.skills.join(", ")}.`;
    }
    updateCardText(elementId) {
    $(`#${elementId} p`).text("Skills: " + this.skills.join(" | "));
}
}


$(document).ready(function() {

    let currentTheme = 'light';

$('#themeToggle').click(function() {
    if (currentTheme === 'light') {
        $('body').attr('data-theme', 'dark');
        $(this).text("☀️ Light Mode");
        currentTheme = 'dark';
    } else {
        $('body').removeAttr('data-theme');
        $(this).text("🌙 Dark Mode");
        currentTheme = 'light';
    }
});
    
    const myProfile = new DeveloperProfile(
        "Sahira Bibi", 
        "Full-Stack Developer", 
        ["HTML5", "CSS3", "Python", "jQuery"]
    );

    $('#magicBtn').click(function() {
       
        $('#myCard').css({
            'background': '#764ba2',
            'color': 'white',
            'transition': '0.5s'
        });

     
        alert(myProfile.getMagicMessage());
        myProfile.updateCardText('myCard');
        
        
        $(this).text("Magic Activated! ✨");
    });
});