from inertia import render

def index(request):
       return render(request, 'Index/App', props={
              'intialValue': 1 
       })