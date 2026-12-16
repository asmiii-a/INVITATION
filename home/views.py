
from django.shortcuts import render

def home(request):
    return render(request, 'home/index.html')

def notices(request):
    return render(request, 'home/notices.html')
