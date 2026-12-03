$(document).ready(function () {
    $("#fInitial").text($("#userName").text().charAt(0));

    $(window).on('load', function () {
        if ($(this)[0].location.pathname == "/Communications") {
            scrollToBottom($(".chat_windows"));
        }
    })

    $("#messageInput").on('focus', function () {
        scrollToBottom($(".chat_windows"));
    });

    $(".shop-link").on('click', function () {
        window.location.href = "/Home/Shop";
    });

    $(".chat-link").on('click', function () {
        window.location.href = "/Communications";
    });

    $(".folder-link").on('click', function () {
        window.location.href = "/Profile/FileManager";
    });

    $(".taskboard-link").on('click', function () {
        window.location.href = "/Profile/TaskBoard";
    });

    $(".schedule-link").on('click', function () {
        window.location.href = "/Profile/Schedule";
    });
    $(".schedule-link-ai").on('click', function () {
        window.location.href = "/Profile/Schedule/#";
    });

    $(".staff-link").on('click', function () {
        window.location.href = "/Profile/Staff";
    });

    $("div[class*='view-teamate'").on('click', function () {
        //window.location.href = "/Profile/AboutMe";
    });

    $(".task-link").on('click', function () {
        $('#existingTaskModal').modal('hide');
        $("#generalTaskSubmitBtn").attr('type', 'button');
        $('#generalTaskInput').val('');
        $("#addTaskModal").modal('show');
    });

    // Functions
    function scrollToBottom(selectedClass) {
        selectedClass[0].scrollTop = selectedClass[0].scrollHeight;
    }
});

function viewPass() {
    var x = document.getElementById("password");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}

(function () {
    // Paste your deployed Apps Script Web App URL here:
    var WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwvFtjcagH_ho3k2tWsbMSBmwauaXFR1wXnzgc7jKBcktjE3g1iesQX5CB4QicZlRL5/exec';

    var dialog = document.getElementById('betaDialog');
    var form = document.getElementById('betaForm');
    var btn = form.querySelector('.beta-submit');
    var msg = form.querySelector('.msg');

    function show(text, ok) {
        msg.textContent = text;
        msg.className = 'msg ' + (ok ? 'ok' : 'err');
    }

    // Open from any link/button with data-beta-open
    document.addEventListener('click', function (e) {
        var opener = e.target.closest('[data-beta-open]');
        if (opener) {
            e.preventDefault();
            msg.className = 'msg';
            dialog.showModal();
        }
    });

    // Close: X button, Escape (built in), or click on the backdrop
    dialog.querySelector('.beta-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) {
        if (e.target === dialog) dialog.close();
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        msg.className = 'msg';

        var name = form.name.value.trim();
        var email = form.email.value.trim();
        if (!name) return show('Please enter your name.', false);
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return show('Please enter a valid email.', false);

        btn.disabled = true;
        try {
            // no-cors: Apps Script sends no CORS headers, so the response is opaque.
            // A resolved fetch means the request went out.
            await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: new URLSearchParams(new FormData(form))
            });
            form.reset();
            show("Thanks, you're on the list! We'll email you when the beta opens.", true);
            setTimeout(function () { if (dialog.open) dialog.close(); }, 2500);
        } catch (err) {
            show('Something went wrong. Please try again.', false);
        } finally {
            btn.disabled = false;
        }
    });
})();
