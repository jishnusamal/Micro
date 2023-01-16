from django.shortcuts import render

def signup(request):
    return render(request, 'mail/signup.html', context={'fname': 'jishnu'})