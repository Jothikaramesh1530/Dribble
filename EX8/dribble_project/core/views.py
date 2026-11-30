from django.shortcuts import render

# Create your views here.

def home(request):
    query = request.GET.get('q', '')
    return render(request, 'core/index.html', {'query': query})

def inspiration(request):
    return render(request, 'core/inspiration.html')

def find_work(request):
    return render(request, 'core/find_work.html')

def learn_design(request):
    return render(request, 'core/learn_design.html')

def go_pro(request):
    return render(request, 'core/go_pro.html')

def signin(request):
    return render(request, 'core/signin.html')

def signup(request):
    return render(request, 'core/signup.html')

def shot_detail(request, title):
    return render(request, 'core/detail.html', {'title': title.replace('-', ' ').title()})
