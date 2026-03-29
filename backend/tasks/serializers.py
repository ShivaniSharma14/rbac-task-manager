from rest_framework import serializers
from . models import Task
from django.utils import timezone

class TaskSerializer(serializers.ModelSerializer):
    owner_first_name = serializers.CharField(source="owner.first_name", read_only=True)
    owner_last_name = serializers.CharField(source="owner.last_name", read_only=True)
    owner_email = serializers.EmailField(source="owner.email", read_only=True)    
    class Meta:
        model = Task
        fields = ['id','owner','title','description','status','priority',
                  'due_date','created_at','updated_at','owner_first_name',
            'owner_last_name',
            "owner_email",]
        read_only_fields = ['id','owner','created_at','updated_at','owner_first_name',
            'owner_last_name',
            "owner_email",]
    def validate_title(self, value):
        if not value.strip():
            raise serializers.ValidationError("Title cannot be blank.")
        return value

    def validate_due_date(self, value):
        if value and value < timezone.localdate():
            raise serializers.ValidationError("Due date cannot be in the past.")
        return value