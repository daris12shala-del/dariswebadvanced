$(window).ready(function(){
    alert('it is working!!!')
})


$('#btn').click(function(){
    console.log($('#h1').text())
    $('#h1').append('1930B')

})

$('btn2').on('click',function(){
    console.log('second button is clicked')
})
$('#myDiv').click(function(){
    $(this).addClass('clicked')
})

.find('span')
.attr('title','hover over me')

$('#btn3').click(function(){
//$('.hidden').show()
//$('.hidden').show(300)
$('.hidden').show('slow')
})

$('btn4').onclick(function(){
    $('.hidden').hide()
})

$('#square').onclick(function(){
    $('#square').animate({
        'width':'200px',
        'height' :'200px'

    })
})


$('.testing').onclick(function(){
    $('.testing').animate({
        'left':'+=50px',
        'opacity':0.25,
        'fontsize':'30px'
    },
    300,
    function(){
    console.log('animation is complete')
    }
)
})