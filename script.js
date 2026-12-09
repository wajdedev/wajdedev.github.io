$(function () {
  var menu = $('nav ul')

  // Toggle mobile menu on #openup click
  $('#openup').on('click', function (e) {
    e.preventDefault()
    menu.slideToggle(300)
  })

  // Reset inline styles when resizing back to desktop
  $(window).resize(function () {
    if ($(this).width() > 600) {
      menu.removeAttr('style')
    }
  })

  // Smooth scrolling for section links (excluding #openup)
  $('a[href^="#"]')
    .not('#openup')
    .on('click', function (event) {
      var targetId = $(this).attr('href')
      if (targetId.length > 1) {
        var $target = $(targetId)

        if ($target.length) {
          event.preventDefault()

          var isMobile = $(window).width() <= 600
          if (isMobile && menu.is(':visible')) {
            menu.slideUp(300)
          }

          var headerHeight = isMobile
            ? 70
            : $('#top-header').outerHeight() || 70

          $('html, body').animate(
            {
              scrollTop: $target.offset().top - headerHeight,
            },
            600
          )
        }
      }
    })

  // Static-friendly contact form handler
  $('#contact-form').on('submit', function (event) {
    event.preventDefault()

    // CUSTOMIZE: החלף לכתובת האימייל העסקית שלך
    var myEmail = 'wajdedev@gmail.com'

    var name = $('#client-name').val().trim()
    var email = $('#client-email').val().trim()
    var message = $('#client-message').val().trim()

    var subject = encodeURIComponent('פנייה חדשה לבניית דף נחיתה מאת ' + name)
    var body = encodeURIComponent(
      'שם: ' +
        name +
        '\n' +
        'אימייל: ' +
        email +
        '\n\n' +
        'פרטי הפרויקט:\n' +
        message
    )

    $('#form-status').text('פותח את תוכנת המייל שלך לשליחת הפנייה...')

    window.location.href =
      'mailto:' + myEmail + '?subject=' + subject + '&body=' + body
  })
})

document.getElementById('current-year').textContent = new Date().getFullYear()
